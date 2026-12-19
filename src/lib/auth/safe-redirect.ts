/**
 * Chuẩn hoá "đích chuyển hướng sau đăng nhập" thành đường dẫn NỘI BỘ an toàn.
 *
 * Vì sao cần: các route `src/app/auth/*` từng ghép thẳng `?next=` / `?redirect=`
 * / `?fallback=` vào Location, nên `next=.evil.com`, `next=@evil.com`,
 * `redirect=//evil.com`, `redirect=\\evil.com` đưa người vừa đăng nhập sang host
 * của kẻ tấn công (audit 01/11/2026, run-1).
 *
 * Luật: chỉ chấp nhận đường dẫn tuyệt đối **cùng origin** bắt đầu bằng đúng MỘT
 * dấu "/", không chứa "\\" hay "@", phân giải lại bằng URL để chắc chắn origin
 * không đổi; mọi trường hợp khác trả `fallback`.
 */
export function safeInternalPath(raw: unknown, fallback: string): string {
  if (typeof raw !== "string") return fallback;
  let value = raw.trim();
  if (!value) return fallback;

  // Đích hợp lệ có thể chứa tham số đã mã hoá, vd. `/api/sso/well?back=https%3A%2F%2Fwell.nooi.net%2F`
  // (SSO trả về trang con). Vì vậy giải mã MỘT lần rồi mới áp luật — sau khi giải mã vẫn
  // phải là đường dẫn nội bộ bắt đầu bằng đúng một "/".
  // Trước đây mọi giá trị chứa "%2f" bị chặn, khiến đích SSO bị thay bằng /app.
  if (/%[0-9A-Fa-f]{2}/.test(value)) {
    try {
      value = decodeURIComponent(value);
    } catch {
      return fallback;
    }
  }

  // Bắt buộc bắt đầu bằng "/" và KHÔNG phải "//" (protocol-relative).
  if (!value.startsWith("/") || value.startsWith("//")) return fallback;
  // Ký tự dùng để đổi host trong bộ phân giải URL.
  if (value.includes("\\") || value.includes("@") || value.includes("\0")) return fallback;
  // Còn mã hoá kép (%252f → %2f) hoặc dấu chéo đã mã hoá — chặn.
  if (/%2f|%5c|%00/i.test(value)) return fallback;

  // Chỉ nhận ký tự đường dẫn/query/hash thông thường (chặn scheme lẫn vào path).
  if (!/^\/[A-Za-z0-9\-._~!$&'()*+,;=%/?#\[\]]*$/.test(value)) return fallback;

  try {
    const base = "https://nooi.net";
    const url = new URL(value, base);
    if (url.origin !== base) return fallback;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
}
