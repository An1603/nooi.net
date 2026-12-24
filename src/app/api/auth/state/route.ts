import { NextResponse, type NextRequest } from "next/server";
import crypto from "crypto";
import { createClient } from "@/lib/supabase/server";

/**
 * Trạng thái NOOI ID cho các trang con (vuon / well / gis).
 *
 * GET /api/auth/state?aud=well   (gửi kèm cookie phiên nooi.net — credentials: 'include')
 *   → { logged_in: false }                                nếu chưa đăng nhập
 *   → { logged_in: true, uid, name, email, t? }           nếu đã đăng nhập
 *
 * `t` chỉ được cấp khi:
 *   - Origin của request đúng bằng origin của phân hệ `aud` (danh sách trắng), và
 *   - Request gửi kèm cookie phiên hợp lệ của nooi.net.
 * Token `t` ký bằng đúng khoá HMAC mà phân hệ đó dùng để xác thực (hạn 3 phút).
 *
 * Nhờ vậy mỗi trang con chỉ cần gọi endpoint này định kỳ (và khi quay lại tab) để
 * biết NOOI ID đang đăng nhập / đã đăng xuất — đồng bộ phiên giữa mọi phân hệ.
 */

const SITES: Record<string, { secretEnv: string; origin: string }> = {
  well: { secretEnv: "WELL_SSO_SECRET", origin: "https://well.nooi.net" },
  vuon: { secretEnv: "VUON_SSO_SECRET", origin: "https://vuon.nooi.net" },
  gis: { secretEnv: "GIS_SSO_SECRET", origin: "https://gis.nooi.net" },
};

const ALLOWED_ORIGINS = new Set(Object.values(SITES).map((s) => s.origin));

function sign(payload: Record<string, unknown>, secret: string) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const mac = crypto.createHmac("sha256", secret).update(body).digest("base64url");
  return `${body}.${mac}`;
}

function corsHeaders(origin: string | null): Record<string, string> {
  const base: Record<string, string> = {
    Vary: "Origin",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Cache-Control": "no-store",
  };
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    base["Access-Control-Allow-Origin"] = origin;
    base["Access-Control-Allow-Credentials"] = "true";
  }
  return base;
}

export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders(request.headers.get("origin")),
  });
}

export async function GET(request: NextRequest) {
  const origin = request.headers.get("origin");
  const aud = (request.nextUrl.searchParams.get("aud") || "").trim();
  const site = SITES[aud];
  const headers = corsHeaders(origin);

  let user = null;
  try {
    const supabase = await createClient();
    const res = await supabase.auth.getUser();
    user = res.data.user;
  } catch {
    user = null;
  }

  if (!user) {
    return NextResponse.json({ logged_in: false }, { headers });
  }

  const meta = (user.user_metadata || {}) as Record<string, unknown>;
  const name = (meta.full_name as string) || (meta.name as string) || "";
  const avatar =
    (meta.avatar_url as string) || (meta.picture as string) || (meta.avatar as string) || "";
  const body: Record<string, unknown> = {
    logged_in: true,
    uid: user.id,
    name,
    email: user.email || "",
    avatar,
  };

  // Chỉ cấp token cho đúng phân hệ đang gọi (origin khớp danh sách trắng).
  const secret = site ? process.env[site.secretEnv] || "" : "";
  if (site && secret && origin === site.origin) {
    body.t = sign(
      {
        u: user.id,
        e: user.email || "",
        n: name,
        av: avatar,
        x: Math.floor(Date.now() / 1000) + 180,
      },
      secret,
    );
  }

  return NextResponse.json(body, { headers });
}
