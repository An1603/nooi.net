import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { VideoFeedDoc } from "@/components/content/VideoFeedDoc";
import { xetQuyenXem } from "@/lib/video/quyen-xem";
import { nguoiDangXem } from "@/lib/video/nguoi-xem";
import { laDanhMuc } from "@/lib/video/danh-muc";
import type { VideoDoc } from "@/lib/video/kenh-phat";

export const dynamic = "force-dynamic";

/** Video trong luồng — có đường phát, kèm `cong_khai` để cổng gác xét quyền + mốc xuất bản để sắp xếp. */
type VideoLuong = VideoDoc & {
  cong_khai?: boolean | null;
  ngay_xuat_ban?: string | null;
  created_at?: string | null;
};

/**
 * XEM VIDEO TRONG KHU THÀNH VIÊN `/app/videos/<mã>`.
 *
 * Ngài An chốt 27/11/2026: trong `/app` chỉ còn MỘT cửa video. Trang này chính là bản thành viên
 * của `/video/<mã>` — dùng đúng thành phần luồng xem (`VideoFeedDoc`), đúng cách tính quyền, chỉ
 * khác đường về (`/app/videos`). Không có bản sao giao diện nào để lệch nhau về sau.
 *
 * Danh sách nạp vào luồng = bài đã xuất bản + bài CỦA CHÍNH MÌNH (kể cả nháp, để xem trước).
 * CHỐT CHẶN Ở MÁY CHỦ: video chưa mở quyền thì `url` bị bỏ NGAY trước khi gửi xuống trình duyệt.
 */
export default async function XemVideoTrongAppPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ dm?: string }>;
}) {
  const { id } = await params;
  const { dm } = await searchParams;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const COT =
    "id, title, description, url, kenh_phat, thumbnail_url, duration, khung_hinh, danh_muc, cong_khai, ngay_xuat_ban, created_at";

  // `?dm=` (từ lưới truyền sang) ⇒ luồng chỉ gồm video của danh mục đó, đúng thứ tự lưới.
  const admin = createAdminClient();
  let qCongKhai = admin.from("videos").select(COT).eq("status", "published");
  if (dm) qCongKhai = qCongKhai.eq("danh_muc", dm);
  let qCuaToi = supabase.from("videos").select(COT).eq("user_id", user?.id ?? "");
  if (dm) qCuaToi = qCuaToi.eq("danh_muc", dm);

  const [nguoi, { data: xuatBan }, { data: cuaToi }] = await Promise.all([
    nguoiDangXem(),
    qCongKhai
      .order("ngay_xuat_ban", { ascending: false, nullsFirst: false })
      .order("created_at", { ascending: false })
      .limit(300),
    qCuaToi
      .order("ngay_xuat_ban", { ascending: false, nullsFirst: false })
      .order("created_at", { ascending: false }),
  ]);

  const theoMa = new Map<string, VideoLuong>();
  for (const v of (xuatBan ?? []) as unknown as VideoLuong[]) theoMa.set(v.id, v);
  for (const v of (cuaToi ?? []) as unknown as VideoLuong[]) theoMa.set(v.id, v);

  // Gộp hai nguồn rồi xếp lại: NGÀY XUẤT BẢN mới nhất trước, hoà thì bài mới thêm trước —
  // đúng thứ tự lưới để vuốt / phím ← → không lệch.
  const tatCa = [...theoMa.values()].sort(
    (a, b) =>
      (b.ngay_xuat_ban || b.created_at || "").localeCompare(a.ngay_xuat_ban || a.created_at || "") ||
      (b.created_at || "").localeCompare(a.created_at || "")
  );
  if (!tatCa.some((v) => v.id === id)) notFound();

  // Bỏ ĐƯỜNG PHÁT của mọi video chưa mở quyền cho người này (giữ `kenh_phat` để hiện đúng nhãn kênh)
  const videos: VideoLuong[] = tatCa.map((v) => (xetQuyenXem(v, nguoi).mo ? v : { ...v, url: null }));
  const tenMuc = dm && laDanhMuc(dm) ? laDanhMuc(dm)!.ten : dm ? dm : null;
  const thamSoBai = dm ? `?dm=${encodeURIComponent(dm)}` : "";

  return (
    <VideoFeedDoc
      videos={videos}
      tieuDe={tenMuc || "Kho video NOOI"}
      duongDanDong={`/app/videos${thamSoBai}`}
      duongDanDo="/app/videos"
      tienToBai="/app/videos"
      thamSoBai={thamSoBai}
      batDauId={id}
      nguoiCongKhai={nguoi}
      quayLaiDangNhap={`/app/videos/${id}${thamSoBai}`}
    />
  );
}
