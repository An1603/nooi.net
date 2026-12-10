"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Hiện dần khi cuộn tới. Nhẹ: chỉ IntersectionObserver, không thư viện, không theo dõi
 * sự kiện scroll. Tôn trọng prefers-reduced-motion; nếu trình duyệt tắt JS thì
 * globals.css bỏ trạng thái ẩn để nội dung vẫn đọc được.
 */
export default function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [hien, setHien] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setHien(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHien(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.01 },
    );
    io.observe(el);
    // Lưới an toàn: nếu trình duyệt không bắn IntersectionObserver (nhảy neo, chuyển tab),
    // vẫn hiện nội dung sau 1,5 giây. Không bao giờ để chữ bị kẹt ở trạng thái ẩn.
    const bao = window.setTimeout(() => setHien(true), 1500);
    return () => {
      io.disconnect();
      window.clearTimeout(bao);
    };
  }, []);

  return (
    <Tag
      ref={ref as never}
      data-reveal={hien ? "on" : "off"}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${className}`}
    >
      {children}
    </Tag>
  );
}
