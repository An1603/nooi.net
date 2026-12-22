import type { ReactNode } from "react";

/** Khối nội dung có bề rộng chuẩn — dùng chung cho mọi trang tech. */
export function Phan({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>
      {children}
    </section>
  );
}

/** Nhãn nhỏ phía trên tiêu đề mục — mono cyan kiểu NOOI AI. */
export function Nhan({ children }: { children: ReactNode }) {
  return <p className="tech-label mb-3">{children}</p>;
}

/** Tiêu đề mục — serif kiểu NOOI AI. */
export function TieuDe({
  children,
  as: Tag = "h2",
  className = "",
}: {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const size =
    Tag === "h1"
      ? "text-[2rem] leading-[1.08] sm:text-5xl lg:text-[3.4rem]"
      : Tag === "h2"
        ? "text-[1.65rem] sm:text-[2.1rem]"
        : "text-lg sm:text-xl";
  return (
    <Tag className={`font-semibold tracking-[-0.015em] text-foreground ${size} ${className}`}>
      {children}
    </Tag>
  );
}

/** Khung nội dung — nền card, viền mảnh. */
export function The({
  children,
  className = "",
  nhanManh = false,
}: {
  children: ReactNode;
  className?: string;
  nhanManh?: boolean;
}) {
  return (
    <div
      className={`tech-card p-5 sm:p-6 ${
        nhanManh
          ? "!border-[#22D3EE]/45 !bg-white/[0.07] shadow-[0_0_60px_-22px_rgba(34,211,238,0.55)]"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

/** Danh sách gạch đầu dòng có dấu riêng, không dùng bullet mặc định. */
export function DanhSach({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
          <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22D3EE] shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Nút liên kết chính. */
export function Nut({
  href,
  children,
  kieu = "chinh",
  className = "",
}: {
  href: string;
  children: ReactNode;
  kieu?: "chinh" | "vien";
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200";
  const style =
    kieu === "chinh"
      ? "tech-btn-primary text-[#08131c] hover:-translate-y-0.5"
      : "border border-white/20 bg-white/[0.03] text-foreground hover:border-[#22D3EE] hover:text-[#22D3EE]";
  return (
    <a href={href} className={`${base} ${style} ${className}`}>
      {children}
    </a>
  );
}
