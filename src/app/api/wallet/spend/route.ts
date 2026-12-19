import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

/** POST /api/wallet/spend — người dùng tiêu điểm thưởng (POINT) cho một dịch vụ/quyền lợi */
export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    let body: Record<string, unknown>;
    try {
      body = (await req.json()) as Record<string, unknown>;
    } catch {
      return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }

    const points = typeof body.points === "number" ? Math.trunc(body.points) : NaN;
    const merchant = typeof body.merchant === "string" && body.merchant.trim() ? body.merchant.trim() : "nooi";
    const refType = typeof body.refType === "string" ? body.refType.trim() : "spend";
    const refId = typeof body.refId === "string" ? body.refId.trim() : "";
    const idempotencyKey =
      typeof body.idempotencyKey === "string" && body.idempotencyKey.trim().length >= 4
        ? body.idempotencyKey.trim()
        : "";

    if (!Number.isFinite(points) || points <= 0) {
      return NextResponse.json({ error: "points phải là số nguyên dương" }, { status: 400 });
    }
    if (!idempotencyKey) {
      return NextResponse.json({ error: "Thiếu idempotencyKey (tối thiểu 4 ký tự)" }, { status: 400 });
    }

    const { data, error } = await supabase.rpc("wallet_spend_points", {
      p_points: points,
      p_merchant: merchant,
      p_ref_type: refType,
      p_ref_id: refId || idempotencyKey,
      p_idem: idempotencyKey,
    });

    if (error) {
      const msg = error.message || "wallet spend failed";
      const badInput = msg.includes("INSUFFICIENT") || msg.includes("AMOUNT_") || msg.includes("IDEMPOTENCY");
      return NextResponse.json({ error: msg }, { status: badInput ? 400 : 500 });
    }

    return NextResponse.json({ ok: true, result: data });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
