import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin/guard";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const TABLES: Record<string, string> = {
  education: "capability_educations",
  experience: "capability_experiences",
  credential: "capability_credentials",
  relation: "capability_relations",
};

/**
 * POST /api/admin/nang-luc/verify — quản trị xác minh một mục Hồ sơ Năng lực.
 * Khi xác minh lần đầu, cộng 40 điểm uy tín (quy tắc CAPABILITY_VERIFIED) qua Ví NOOI.
 */
export async function POST(req: NextRequest) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const userId = String(body.userId || "");
  const section = String(body.section || "");
  const id = String(body.id || "");
  const verified = body.verified !== false;

  if (!UUID_RE.test(userId) || !UUID_RE.test(id) || !TABLES[section]) {
    return NextResponse.json({ error: "userId / section / id không hợp lệ" }, { status: 400 });
  }

  try {
    const adminClient = createAdminClient();
    const { data: item, error } = await adminClient
      .from(TABLES[section])
      .update({
        is_verified: verified,
        verified_at: verified ? new Date().toISOString() : null,
        verified_by: verified ? admin.userId : null,
      })
      .eq("id", id)
      .eq("user_id", userId)
      .select("id, is_verified")
      .maybeSingle();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    if (!item) return NextResponse.json({ error: "Không tìm thấy mục" }, { status: 404 });

    let trust: Record<string, unknown> = { awarded: false };
    if (verified) {
      await adminClient
        .from("capability_profiles")
        .upsert(
          { user_id: userId, status: "verified", verified_at: new Date().toISOString(), updated_at: new Date().toISOString() },
          { onConflict: "user_id" }
        );

      const { data: grant, error: walletError } = await adminClient.rpc("wallet_admin_grant", {
        p_user: userId,
        p_asset: "TRUST",
        p_points: 40,
        p_rule_code: "CAPABILITY_VERIFIED",
        p_ref_type: `capability_${section}`,
        p_ref_id: id,
        p_idem: `capability:verify:${section}:${id}`,
        p_actor: `admin:${admin.userId}`,
      });
      if (walletError) {
        trust = { awarded: false, reason: walletError.message };
      } else {
        trust = { awarded: true, result: grant };
      }
    }

    return NextResponse.json({ ok: true, item, trust });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
