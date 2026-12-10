import type { ReactNode } from "react";

const DONG = [
  { ten: "Nhập lại dữ liệu giữa các công cụ", gio: 18, rong: "78%" },
  { ten: "Làm báo cáo bằng tay", gio: 14, rong: "61%" },
  { ten: "Trả lời cùng một nhóm câu hỏi", gio: 14, rong: "61%" },
];

/**
 * "Phiếu khám" dựng hoàn toàn bằng CSS — không ảnh, không JS.
 * Mục đích: cho khách thấy sản phẩm bàn giao trước khi trả tiền.
 */
export default function KhamVisual({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`} aria-hidden>
      {/* quầng sáng nền */}
      <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-[radial-gradient(60%_60%_at_30%_20%,rgba(200,148,62,0.20),transparent_70%),radial-gradient(50%_50%_at_80%_80%,rgba(167,139,250,0.18),transparent_70%)] blur-2xl" />

      <div className="animate-float rounded-[1.5rem] border border-primary/25 bg-card/90 p-5 shadow-[0_24px_80px_-32px_rgba(0,0,0,0.9)] backdrop-blur-sm sm:p-6">
        <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.22em] text-primary uppercase">
              Phiếu khám vận hành
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Mẫu · khách 12–40 người · đo 5 quy trình
            </p>
          </div>
          <span className="rounded-full border border-border px-2.5 py-1 text-[10px] text-muted-foreground">
            48 giờ
          </span>
        </div>

        <div className="mt-5">
          <p className="text-[11px] tracking-wide text-muted-foreground uppercase">
            Thời gian mất mỗi tháng
          </p>
          <p className="mt-1 flex items-end gap-2">
            <span className="text-5xl font-semibold tracking-tight text-foreground">46</span>
            <span className="pb-1.5 text-sm text-muted-foreground">giờ · ≈ 5,5 ngày làm việc</span>
          </p>
        </div>

        <div className="mt-6 space-y-4">
          {DONG.map((d, i) => (
            <div key={d.ten}>
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-xs leading-snug text-muted-foreground">{d.ten}</p>
                <p className="shrink-0 text-xs font-medium text-foreground">{d.gio}h</p>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/8">
                <span
                  className="kham-bar block h-full rounded-full bg-gradient-to-r from-primary/80 to-primary"
                  style={{ width: d.rong, animationDelay: `${120 + i * 140}ms` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-2 border-t border-border pt-4 text-[11px] text-muted-foreground sm:grid-cols-2">
          <p>
            <span className="text-primary">3</span> việc nên làm ngay
          </p>
          <p>
            <span className="text-primary">4</span> việc khuyên đừng tự động hoá
          </p>
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-3 py-2">
          <span className="text-[11px] font-semibold text-primary">Hoàn 100%</span>
          <span className="text-[11px] text-muted-foreground">
            nếu không tìm ra tối thiểu 20 giờ/tháng
          </span>
        </div>
      </div>

      {/* thẻ nổi nhỏ */}
      <FloatingTag className="-left-3 top-1/3 sm:-left-6" delay="0s">
        Đo thật, không cảm tính
      </FloatingTag>
      <FloatingTag className="-right-2 bottom-10 sm:-right-6" delay="1.2s">
        Báo cáo 12 trang
      </FloatingTag>
    </div>
  );
}

function FloatingTag({
  children,
  className = "",
  delay = "0s",
}: {
  children: ReactNode;
  className?: string;
  delay?: string;
}) {
  return (
    <span
      className={`animate-float absolute hidden rounded-full border border-border bg-background/90 px-3 py-1.5 text-[10px] font-medium text-foreground shadow-lg backdrop-blur sm:inline-block ${className}`}
      style={{ animationDelay: delay, animationDuration: "7s" }}
    >
      {children}
    </span>
  );
}
