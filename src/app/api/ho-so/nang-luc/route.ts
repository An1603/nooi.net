import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

type Section = "education" | "experience" | "credential" | "relation";

const TABLES: Record<Section, string> = {
  education: "capability_educations",
  experience: "capability_experiences",
  credential: "capability_credentials",
  relation: "capability_relations",
};

const SECTION_KEYS: Record<Section, string> = {
  education: "educations",
  experience: "experiences",
  credential: "credentials",
  relation: "relations",
};

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function str(v: unknown, max: number): string | null {
  if (v === null || v === undefined) return null;
  const s = String(v).trim();
  return s ? s.slice(0, max) : null;
}

function intYear(v: unknown): number | null {
  if (v === null || v === undefined || v === "") return null;
  const n = Number(v);
  if (!Number.isFinite(n)) return null;
  const i = Math.trunc(n);
  if (i < 1900 || i > 2100) return null;
  return i;
}

async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

/** GET /api/ho-so/nang-luc — đọc Hồ sơ Năng lực của chính người dùng */
export async function GET() {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const admin = createAdminClient();
  const [profile, educations, experiences, credentials, relations] = await Promise.all([
    admin.from("capability_profiles").select("*").eq("user_id", user.id).maybeSingle(),
    admin.from("capability_educations").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
    admin.from("capability_experiences").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
    admin.from("capability_credentials").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
    admin.from("capability_relations").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
  ]);

  return NextResponse.json({
    profile: profile.data ?? null,
    educations: educations.data ?? [],
    experiences: experiences.data ?? [],
    credentials: credentials.data ?? [],
    relations: relations.data ?? [],
  });
}

/** PUT /api/ho-so/nang-luc — lưu thông tin chung của Hồ sơ Năng lực */
export async function PUT(req: NextRequest) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const languagesRaw = Array.isArray(body.languages) ? body.languages : [];
  const languages = languagesRaw
    .map((x) => str(x, 40))
    .filter((x): x is string => !!x)
    .slice(0, 12);

  const years = body.years_experience === null || body.years_experience === "" ? null : Number(body.years_experience);
  const yearsExperience =
    years === null || !Number.isFinite(years) ? null : Math.min(80, Math.max(0, Math.trunc(years)));

  const payload = {
    user_id: user.id,
    headline: str(body.headline, 200),
    primary_field: str(body.primary_field, 200),
    years_experience: yearsExperience,
    summary: str(body.summary, 2000),
    languages,
    updated_at: new Date().toISOString(),
  };

  const admin = createAdminClient();
  const { data, error } = await admin
    .from("capability_profiles")
    .upsert(payload, { onConflict: "user_id" })
    .select("*")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true, profile: data });
}

/** POST /api/ho-so/nang-luc — thêm/xoá một mục trong 4 nhóm: education | experience | credential | relation */
export async function POST(req: NextRequest) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const action = body.action === "delete" ? "delete" : "add";
  const section = String(body.section || "") as Section;
  const table = TABLES[section];
  if (!table) {
    return NextResponse.json({ error: "section không hợp lệ" }, { status: 400 });
  }

  const admin = createAdminClient();

  if (action === "delete") {
    const id = String(body.id || "");
    if (!UUID_RE.test(id)) return NextResponse.json({ error: "id không hợp lệ" }, { status: 400 });
    const { error } = await admin.from(table).delete().eq("id", id).eq("user_id", user.id);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true });
  }

  if (body.action === "toggle_public") {
    const id = String(body.id || "");
    if (!UUID_RE.test(id)) return NextResponse.json({ error: "id không hợp lệ" }, { status: 400 });
    const { data, error } = await admin
      .from(table)
      .update({ is_public: body.is_public === true })
      .eq("id", id)
      .eq("user_id", user.id)
      .select("id, is_public")
      .maybeSingle();
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    if (!data) return NextResponse.json({ error: "Không tìm thấy mục" }, { status: 404 });
    return NextResponse.json({ ok: true, item: data });
  }

  const { count } = await admin.from(table).select("*", { count: "exact", head: true }).eq("user_id", user.id);
  if ((count ?? 0) >= 30) {
    return NextResponse.json({ error: "Mỗi nhóm tối đa 30 mục" }, { status: 400 });
  }

  let payload: Record<string, unknown>;
  if (section === "education") {
    const school = str(body.school, 300);
    if (!school) return NextResponse.json({ error: "Thiếu tên trường" }, { status: 400 });
    payload = {
      user_id: user.id,
      school,
      degree: str(body.degree, 200),
      field_of_study: str(body.field_of_study, 200),
      start_year: intYear(body.start_year),
      end_year: intYear(body.end_year),
      description: str(body.description, 1000),
      is_public: body.is_public === true,
    };
  } else if (section === "experience") {
    const organization = str(body.organization, 300);
    const role = str(body.role, 200);
    if (!organization || !role) {
      return NextResponse.json({ error: "Thiếu tổ chức hoặc vai trò" }, { status: 400 });
    }
    payload = {
      user_id: user.id,
      organization,
      role,
      start_year: intYear(body.start_year),
      end_year: intYear(body.end_year),
      is_current: Boolean(body.is_current),
      description: str(body.description, 1000),
      is_public: body.is_public === true,
    };
  } else if (section === "credential") {
    const title = str(body.title, 300);
    const issuer = str(body.issuer, 300);
    if (!title || !issuer) {
      return NextResponse.json({ error: "Thiếu tên chứng chỉ hoặc nơi cấp" }, { status: 400 });
    }
    payload = {
      user_id: user.id,
      title,
      issuer,
      issued_year: intYear(body.issued_year),
      credential_ref: str(body.credential_ref, 200),
      credential_url: str(body.credential_url, 500),
      note: str(body.note, 1000),
      is_public: body.is_public === true,
    };
  } else {
    const relatedName = str(body.related_name, 200);
    const relationship = str(body.relationship, 100);
    if (!relatedName || !relationship) {
      return NextResponse.json({ error: "Thiếu tên người liên hệ hoặc mối quan hệ" }, { status: 400 });
    }
    payload = {
      user_id: user.id,
      related_name: relatedName,
      relationship,
      note: str(body.note, 500),
      is_public: body.is_public === true,
    };
  }

  const { data, error } = await admin.from(table).insert(payload).select("*").single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true, item: data, key: SECTION_KEYS[section] });
}
