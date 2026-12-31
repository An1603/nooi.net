import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { VideoFeedDoc } from "@/components/content/VideoFeedDoc";
import { xetQuyenXem } from "@/lib/video/quyen-xem";
import { nguoiDangXem } from "@/lib/video/nguoi-xem";
import { laDanhMuc } from "@/lib/video/danh-muc";
import type { VideoDoc } from "@/lib/video/kenh-phat";

export const dynamic = "force-dynamic";

/** Video trong luồng — có đường phát, kèm `cong_khai` để cổng gác xét quyền. */
type VideoLuong = VideoDoc & {
  cong_khai?: boolean | null;
  ngay_xuat_ban?: string | null;
  created_at?: string | null;
};

async function layMotVideo(id: string): Promise<VideoLuong | null> {
  const admin = createAdminClient();
  const { data } = await admin
    .from("videos")
    .select("id, title, description, thumbnail_url, duration, khung_hinh, danh_muc, cong_khai")
    .eq("id", id)
    .eq("status", "published")
    .maybeSingle();
  return (data as unknown as VideoLuong) || null;
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const video = await layMotVideo(id);
  if (!video) return { title: "Không tìm thấy video · NOOI" };
  return {
    title: `${video.title} · Kho video NOOI`,
    description: video.description?.slice(0, 160) || "Video trong kho NOOI.",
    openGraph: {
      title: video.title,
      description: video.description?.slice(0, 160) || "Video trong kho NOOI.",
      images: video.thumbnail_url ? [video.thumbnail_url] : undefined,
      locale: "vi_VN",
      type: "video.other",
      siteName: "NOOI",
    },
  };
}

/**
 * Xem video công khai `/video/<mã>` — mở thẳng vào LUỒNG VUỐT, đứng đúng bài vừa bấm.
 *
 * Vì sao là luồng chứ không một trang lẻ: Ngài An chốt 26/11/2026 — bấm xem một video thì
 * “thông tin thu gọn để ưu tiên màn hình video, bấm xem chi tiết mới hiện đầy đủ, và có thể vuốt
 * để xem các video tiếp”. Dùng lại `VideoFeedDoc` (thành phần luồng xem của khu nội bộ, đã xử lý
 * sẵn các bẫy chạm – vuốt – khung hình tự khớp) thay vì viết bản sao.
 *
 * CHỐT CHẶN NẰM Ở MÁY CHỦ: video chưa mở quyền thì `url`/`kenh_phat` bị BỎ NGAY TRƯỚC KHI gửi
 * xuống trình duyệt — không có cách nào moi được đường phát khi chưa qua cổng gác.
 */
export default async function XemVideoCongKhaiPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ dm?: string }>;
}) {
  const { id } = await params;
  const { dm } = await searchParams;
  const nguoi = await nguoiDangXem();
  const admin = createAdminClient();

  const COT =
    "id, title, description, url, kenh_phat, thumbnail_url, duration, khung_hinh, danh_muc, cong_khai, ngay_xuat_ban, created_at";

  /**
   * Luồng xem đi ĐÚNG thứ tự của danh mục vừa bấm (`?dm=` do lưới truyền sang): chỉ nạp video
   * của danh mục đó, xếp theo NGÀY XUẤT BẢN mới nhất trước — giống hệt lưới, nên vuốt / phím ← →
   * đi tiếp đúng các video cùng danh mục. Không có `?dm=` thì luồng là toàn kho, cũng theo ngày
   * xuất bản.
   */
  const napLuong = (theoDanhMuc?: string) => {
    let q = admin.from("videos").select(COT).eq("status", "published");
    if (theoDanhMuc) q = q.eq("danh_muc", theoDanhMuc);
    return q
      .order("ngay_xuat_ban", { ascending: false, nullsFirst: false })
      .order("created_at", { ascending: false })
      .limit(300);
  };

  let { data } = await napLuong(dm);
  let tatCa = (data ?? []) as unknown as VideoLuong[];
  // Danh mục đã đổi / video không còn trong danh mục đó → lùi về toàn kho thay vì 404 oan.
  if (dm && !tatCa.some((v) => v.id === id)) {
    ({ data } = await napLuong());
    tatCa = (data ?? []) as unknown as VideoLuong[];
  }
  if (!tatCa.some((v) => v.id === id)) notFound();

  // Bỏ ĐƯỜNG PHÁT của mọi video chưa mở quyền cho người này (giữ `kenh_phat` để hiện đúng nhãn
  // kênh — nhãn không phải đường phát, bỏ đi thì thông tin trong luồng thành "Chưa rõ kênh")
  const videos: VideoLuong[] = tatCa.map((v) => (xetQuyenXem(v, nguoi).mo ? v : { ...v, url: null }));
  const tenMuc = dm && laDanhMuc(dm) ? laDanhMuc(dm)!.ten : dm ? dm : null;
  const thamSoBai = dm ? `?dm=${encodeURIComponent(dm)}` : "";

  return (
    <VideoFeedDoc
      videos={videos}
      tieuDe={tenMuc || "Kho video NOOI"}
      duongDanDong={`/video${thamSoBai}`}
      duongDanDo="/video"
      tienToBai="/video"
      thamSoBai={thamSoBai}
      batDauId={id}
      nguoiCongKhai={nguoi}
      quayLaiDangNhap={`/video/${id}${thamSoBai}`}
    />
  );
}
