import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

type DestinyPrivacy = { than_so: boolean; tu_vi: boolean; chiem_tinh: boolean };

function clean(v: unknown, max: number): string | null {
  if (v === null || v === undefined) return null;
  const s = String(v).trim();
  return s ? s.slice(0, max) : null;
}

function privacyOf(v: unknown): DestinyPrivacy {
  const o = (v && typeof v === "object" ? v : {}) as Record<string, unknown>;
  return { than_so: o.than_so === true, tu_vi: o.tu_vi === true, chiem_tinh: o.chiem_tinh === true };
}

async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

/** GET /api/ho-so/dinh-danh — mã NOOI ID, liên hệ, quyền riêng tư Tiền định */
export async function GET() {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const admin = createAdminClient();
  const { data, error } = await admin
    .from("profiles")
    .select("nooi_id, full_name, contact_email, contact_phone, contact_address, destiny_privacy")
    .eq("user_id", user.id)
    .maybeSingle();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({
    nooi_id: data?.nooi_id ?? null,
    full_name: data?.full_name ?? null,
    account_email: user.email ?? null,
    contact_email: data?.contact_email ?? null,
    contact_phone: data?.contact_phone ?? null,
    contact_address: data?.contact_address ?? null,
    destiny_privacy: privacyOf(data?.destiny_privacy),
  });
}

/** PUT /api/ho-so/dinh-danh — cập nhật liên hệ + quyền riêng tư Tiền định (không sửa NOOI ID) */
export async function PUT(req: NextRequest) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const contactEmail = clean(body.contact_email, 200);
  const contactPhone = clean(body.contact_phone, 30);
  const contactAddress = clean(body.contact_address, 300);

  if (contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
    return NextResponse.json({ error: "Email liên hệ không hợp lệ" }, { status: 400 });
  }
  if (contactPhone && !/^[0-9+\-() .]{6,30}$/.test(contactPhone)) {
    return NextResponse.json({ error: "Số điện thoại liên hệ không hợp lệ" }, { status: 400 });
  }

  const privacy = privacyOf(body.destiny_privacy);

  const admin = createAdminClient();
  const { data, error } = await admin
    .from("profiles")
    .update({
      contact_email: contactEmail,
      contact_phone: contactPhone,
      contact_address: contactAddress,
      destiny_privacy: privacy,
      updated_at: new Date().toISOString(),
    })
    .eq("user_id", user.id)
    .select("nooi_id, contact_email, contact_phone, contact_address, destiny_privacy")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true, profile: data });
}
