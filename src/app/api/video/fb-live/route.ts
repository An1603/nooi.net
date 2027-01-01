import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

/**
 * Trực tiếp Facebook -> hỏi máy chủ restream (live.nooi.net, chạy trên VPS) xem luồng còn đang
 * phát không và lấy địa chỉ HLS để phát bằng thẻ <video> của NOOI.
 *
 * Vì sao cần cầu nối này: iframe của Facebook luôn tự phát CÂM, mà iframe khác miền thì trang
 * không bật tiếng hộ được. Tự restream (ffmpeg kéo luồng DASH của Facebook -> HLS 3 mức chất
 * lượng + cửa sổ tua lại) cho ta trình phát riêng: có tiếng, chọn được chất lượng, có thanh tua.
 *
 * Route này chỉ trả `{live, manifest}` — không lộ khoá, không lộ link nguồn của Facebook.
 */
const RELAY = process.env.NOOI_LIVE_RELAY || "http://127.0.0.1:3131";
const ORIGIN = process.env.NOOI_LIVE_ORIGIN || "https://live.nooi.net";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const id = (req.nextUrl.searchParams.get("v") ?? "").trim();
  if (!id) return NextResponse.json({ live: false });

  const admin = createAdminClient();
  const { data } = await admin
    .from("videos")
    .select("url, kenh_phat, status")
    .eq("id", id)
    .maybeSingle();

  // Chỉ bài đã xuất bản, có kênh Facebook — không để lộ bài nháp
  if (!data || data.status !== "published" || data.kenh_phat !== "facebook" || !data.url) {
    return NextResponse.json({ live: false });
  }

  try {
    const r = await fetch(
      `${RELAY}/api/live?url=${encodeURIComponent(String(data.url))}`,
      { cache: "no-store", signal: AbortSignal.timeout(45_000) }
    );
    if (r.ok) {
      const d = (await r.json()) as { live?: boolean; manifest?: string };
      if (d.live && d.manifest) {
        return NextResponse.json({ live: true, manifest: `${ORIGIN}${d.manifest}` });
      }
    }
  } catch {
    /* máy chủ restream tắt -> để trình phát quay về iframe Facebook */
  }
  return NextResponse.json({ live: false });
}
