/**
 * Danh mục của kho video NOOI.
 *
 * Vì sao để trong mã chứ không mở bảng riêng: đây chỉ là NHÃN PHÂN LOẠI — giống hệt cách
 * `khung_hinh` và `kenh_phat` đang làm. Cột `videos.danh_muc` giữ MÃ (slug), còn tên hiển thị
 * khai ở đây. Muốn thêm danh mục: thêm một dòng vào DANH_MUC rồi gán mã đó cho video.
 *
 * Mã nào có trong dữ liệu mà chưa khai ở đây vẫn hiển thị được (lấy chính mã làm tên) —
 * nên không bao giờ mất video vì thiếu danh mục.
 */

export interface DanhMuc {
  slug: string;
  ten: string;
  moTa: string;
}

export const DANH_MUC: DanhMuc[] = [
  {
    slug: "truc-tiep",
    ten: "Trực tiếp",
    moTa: "Livestream đang phát theo thời gian thực — các buổi truyền trực tiếp từ trang thông tin địa phương và sự kiện của NOOI.",
  },
  {
    slug: "mang-den",
    ten: "Măng Đen",
    moTa: "Tư liệu quy hoạch, hạ tầng và dự án Khu du lịch Măng Đen: các phân khu, cao tốc Quảng Ngãi–Kon Tum, sân bay, khu đô thị Sun Group.",
  },
  {
    slug: "quy-hoach",
    ten: "Quy hoạch",
    moTa: "Bản đồ, sơ đồ phân khu, điều chỉnh quy hoạch các khu vực NOOI quan tâm.",
  },
  {
    slug: "bai-giang",
    ten: "Bài giảng",
    moTa: "Bài giảng, chia sẻ nội bộ của NOOI.",
  },
  {
    slug: "ai-canh-bao",
    ten: "AI Cảnh Báo",
    moTa: "Cảnh báo của giới nghiên cứu về trí tuệ nhân tạo: nguy cơ mất việc, an toàn AI, hệ quả xã hội — tư liệu để NOOI tham chiếu và phản biện.",
  },
  {
    slug: "cloud-view",
    ten: "Cloud View",
    moTa: "Tư liệu cảnh ngắm mây (cloud view) cho dự án NOOI Forest: sân gỗ, café và điểm ngắm biển mây Măng Đen.",
  },
];

export function laDanhMuc(slug: string): DanhMuc | undefined {
  return DANH_MUC.find((d) => d.slug === slug);
}

/** Tên hiển thị của một mã danh mục; mã lạ thì trả về chính mã. */
export function tenDanhMuc(slug?: string | null): string {
  if (!slug) return "";
  return laDanhMuc(slug)?.ten ?? slug;
}

/**
 * Đường dẫn tới danh sách video của một danh mục TRONG KHU THÀNH VIÊN.
 *
 * Ngài An chốt 27/11/2026: `/app` chỉ còn một cửa video — danh mục là **bộ lọc** trên kho video
 * (`?dm=`), không phải trang riêng. Hàm này để mọi chỗ gọi vẫn ra đúng chỗ, không phải sửa rải rác.
 */
export function duongDanDanhMuc(slug: string): string {
  return `/app/videos?dm=${encodeURIComponent(slug)}`;
}

/**
 * Video có nằm trong một BÀI HỌC không — quyết định có hiện nút “Mở bài” trong luồng xem.
 *
 * Ngài An chốt 26/11/2026: *“Nút ‘Mở bài’ chỉ xuất hiện khi video có trong 1 bài học”* — video tư
 * liệu (quy hoạch, tin tức…) mà vẫn có nút đó chỉ tổ rối mắt.
 *
 * Hiện nhận diện theo danh mục **“Bài giảng”** (`bai-giang`) vì kho video CHƯA có cột nối tới bảng
 * `lessons`. Khi nào có cột nối bài học thật thì chỉ cần sửa DUY NHẤT hàm này.
 */
export const DANH_MUC_BAI_HOC = "bai-giang";

export function thuocBaiHoc(danhMuc?: string | null): boolean {
  return danhMuc === DANH_MUC_BAI_HOC;
}

/**
 * Danh mục KHÔNG cần đăng nhập — video thuộc các danh mục này ai cũng xem được.
 *
 * Ngài An chốt 26/11/2026: *“Danh mục Măng Đen và Quy hoạch hãy không cần yêu cầu đăng nhập.”*
 *
 * Vì sao để ở đây chứ không đặt cờ `cong_khai` cho từng video: đây là tính chất của **DANH MỤC**.
 * Video nạp sau này vào Măng Đen / Quy hoạch **tự động công khai**, không phải nhớ đặt cờ lại —
 * còn đặt cờ từng bài thì chỉ cần quên một lần là video mới lại bị khoá.
 *
 * Cổng gác duy nhất `xetQuyenXem` đọc danh sách này, nên lưới công khai, trang xem và luồng xem
 * đều theo cùng một luật.
 */
export const DANH_MUC_CONG_KHAI = ["truc-tiep", "mang-den", "quy-hoach", "ai-canh-bao"];

/** Danh mục này có mở công khai (không cần đăng nhập) không? */
export function danhMucCongKhai(slug?: string | null): boolean {
  return !!slug && DANH_MUC_CONG_KHAI.includes(slug);
}
