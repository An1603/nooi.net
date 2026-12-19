import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin/guard";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ASSETS = new Set(["POINT", "TRUST"]);
const POINT_TWO_PERSON_THRESHOLD = 500;
const TRUST_TWO_PERSON_THRESHOLD = 50;

/**
 * POST /api/wallet/admin/grant — quản trị cộng/ghi điểm thưởng hoặc điểm uy tín.
 * Ngưỡng hai người duyệt: POINT > 500 hoặc TRUST > 50 (tuyệt đối) phải có email
 * của một quản trị khác đã duyệt (secondApproverEmail).
 */
export async function POST(req: NextRequest) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const userId = typeof body.userId === "string" ? body.userId.trim() : "";
  const asset = typeof body.asset === "string" ? body.asset.trim() : "";
  const points = typeof body.points === "number" ? Math.trunc(body.points) : NaN;
  const ruleCode = typeof body.ruleCode === "string" ? body.ruleCode.trim() : "";
  const refType = typeof body.refType === "string" ? body.refType.trim() : "admin";
  const refId = typeof body.refId === "string" ? body.refId.trim() : "";
  const idemInput = typeof body.idempotencyKey === "string" ? body.idempotencyKey.trim() : "";
  const secondApproverEmail =
    typeof body.secondApproverEmail === "string" ? body.secondApproverEmail.trim().toLowerCase() : "";

  if (!UUID_RE.test(userId)) {
    return NextResponse.json({ error: "userId không hợp lệ" }, { status: 400 });
  }
  if (!ASSETS.has(asset)) {
    return NextResponse.json({ error: "Chỉ được cấp POINT hoặc TRUST" }, { status: 400 });
  }
  if (!Number.isFinite(points) || points === 0) {
    return NextResponse.json({ error: "points phải là số nguyên khác 0" }, { status: 400 });
  }
  if (asset === "POINT" && points < 0) {
    return NextResponse.json({ error: "Không trừ điểm thưởng bằng lệnh cấp" }, { status: 400 });
  }
  if (!ruleCode) {
    return NextResponse.json({ error: "Thiếu ruleCode" }, { status: 400 });
  }

  const needsSecond =
    (asset === "POINT" && points > POINT_TWO_PERSON_THRESHOLD) ||
    (asset === "TRUST" && Math.abs(points) > TRUST_TWO_PERSON_THRESHOLD);

  let actor = `admin:${admin.userId}`;
  if (needsSecond) {
    if (!secondApproverEmail) {
      return NextResponse.json(
        { error: "Lệnh trên ngưỡng cần secondApproverEmail của một quản trị khác đã duyệt" },
        { status: 400 }
      );
    }
    if (admin.email && secondApproverEmail === admin.email.toLowerCase()) {
      return NextResponse.json({ error: "Người duyệt thứ hai phải khác người gửi lệnh" }, { status: 400 });
    }
    const adminClient = createAdminClient();
    const { data: second } = await adminClient
      .from("admin_users")
      .select("email")
      .ilike("email", secondApproverEmail)
      .maybeSingle();
    if (!second) {
      return NextResponse.json({ error: "Không tìm thấy quản trị là người duyệt thứ hai" }, { status: 400 });
    }
    actor += `|second:${secondApproverEmail}`;
  }

  const idempotencyKey = idemInput || `admin:${admin.userId}:${crypto.randomUUID()}`;

  try {
    const adminClient = createAdminClient();
    const { data, error } = await adminClient.rpc("wallet_admin_grant", {
      p_user: userId,
      p_asset: asset,
      p_points: points,
      p_rule_code: ruleCode,
      p_ref_type: refType,
      p_ref_id: refId || idempotencyKey,
      p_idem: idempotencyKey,
      p_actor: actor,
    });

    if (error) {
      const msg = error.message || "wallet grant failed";
      const badInput =
        msg.includes("RULE_") ||
        msg.includes("ASSET_") ||
        msg.includes("USER_REQUIRED") ||
        msg.includes("IDEMPOTENCY") ||
        msg.includes("AMOUNT_") ||
        msg.includes("POINT_NEGATIVE") ||
        msg.includes("INSUFFICIENT");
      return NextResponse.json({ error: msg }, { status: badInput ? 400 : 500 });
    }

    return NextResponse.json({ ok: true, result: data });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
