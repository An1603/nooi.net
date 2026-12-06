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

/** Nhãn nhỏ phía trên tiêu đề mục. */
export function Nhan({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
      {children}
    </p>
  );
}

/** Tiêu đề mục. */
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
      ? "text-3xl sm:text-4xl lg:text-5xl"
      : Tag === "h2"
        ? "text-2xl sm:text-3xl"
        : "text-lg sm:text-xl";
  return (
    <Tag className={`font-semibold tracking-tight text-foreground ${size} ${className}`}>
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
      className={`rounded-2xl border p-5 sm:p-6 ${
        nhanManh
          ? "border-primary/40 bg-card shadow-[0_0_0_1px_rgba(200,148,62,0.08)]"
          : "border-border bg-card/60"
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
          <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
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
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors";
  const style =
    kieu === "chinh"
      ? "bg-primary text-primary-foreground hover:bg-primary/90"
      : "border border-border text-foreground hover:border-primary/50 hover:text-primary";
  return (
    <a href={href} className={`${base} ${style} ${className}`}>
      {children}
    </a>
  );
}
