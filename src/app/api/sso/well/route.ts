import { NextResponse, type NextRequest } from "next/server";
import crypto from "crypto";
import { createClient } from "@/lib/supabase/server";

/**
 * SSO NOOI → NOOI WELL (well.nooi.net)
 *
 * GET /api/sso/well             → đã đăng nhập: cấp token, chuyển về Well
 *                               → chưa: chuyển sang /login?redirect=...
 * GET /api/sso/well?silent=1    → chưa đăng nhập thì quay về Well kèm ?sso=none
 * GET /api/sso/well?logout=1    → đăng xuất nooi.net rồi quay về Well
 *
 * Token: base64url(payload) + "." + HMAC-SHA256(payload, WELL_SSO_SECRET), hạn 3 phút.
 * Well xác thực bằng cùng khoá bí mật — không cần gọi lại Supabase.
 */

const WELL = "https://well.nooi.net";

const ALLOWED_HOSTS = new Set([
  "nooi.net",
  "www.nooi.net",
  "app.nooi.net",
  "admin.nooi.net",
  "ekid.nooi.net",
  "opc.nooi.net",
]);

function publicOrigin(request: NextRequest): string {
  const raw = (
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host") ||
    ""
  )
    .split(",")[0]
    .trim()
    .toLowerCase();

  const host = ALLOWED_HOSTS.has(raw) ? raw : "nooi.net";
  return `https://${host}`;
}

function sign(payload: Record<string, unknown>, secret: string) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const mac = crypto.createHmac("sha256", secret).update(body).digest("base64url");
  return `${body}.${mac}`;
}

function safeBack(raw: string | null): string {
  const back = raw || `${WELL}/`;
  return /^https:\/\/well\.nooi\.net(\/|$|\?)/.test(back) ? back : `${WELL}/`;
}

function withSsoNone(back: string): string {
  try {
    const u = new URL(back);
    u.searchParams.set("sso", "none");
    return u.toString();
  } catch {
    return `${WELL}/?sso=none`;
  }
}

export async function GET(request: NextRequest) {
  const secret = process.env.WELL_SSO_SECRET || "";
  if (!secret) {
    return NextResponse.json(
      { error: "Chưa cấu hình WELL_SSO_SECRET trên nooi.net" },
      { status: 500 },
    );
  }

  const { searchParams, pathname, search } = request.nextUrl;
  const origin = publicOrigin(request);
  const back = safeBack(searchParams.get("back"));
  const silent = searchParams.get("silent") === "1";
  const logout = searchParams.get("logout") === "1";

  const supabase = await createClient();

  if (logout) {
    await supabase.auth.signOut();
    return NextResponse.redirect(back);
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    if (silent) return NextResponse.redirect(withSsoNone(back));
    const login = new URL("/login", origin);
    login.searchParams.set("redirect", pathname + search);
    return NextResponse.redirect(login);
  }

  const meta = (user.user_metadata || {}) as Record<string, unknown>;
  const token = sign(
    {
      u: user.id,
      e: user.email || "",
      n: (meta.full_name as string) || (meta.name as string) || "",
      av:
        (meta.avatar_url as string) || (meta.picture as string) || (meta.avatar as string) || "",
      x: Math.floor(Date.now() / 1000) + 180,
    },
    secret,
  );

  const dest = new URL("/auth.html", WELL);
  dest.searchParams.set("t", token);
  dest.searchParams.set("back", back);
  return NextResponse.redirect(dest);
}
