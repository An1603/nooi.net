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
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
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
