import Link from "next/link";
import NextImage from "next/image";
import type { CSSProperties } from "react";
import {
  Sprout,
  TreePine,
  HeartPulse,
  GraduationCap,
  Compass,
  Map as MapIcon,
  Cpu,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

/**
 * KHỐI “HỆ SINH THÁI NOOI” — sơ đồ vòng tròn quanh logo NOOI.
 *
 * Mỗi ứng dụng/phân hệ là một icon bo góc kiểu app (squircle) với gradient riêng.
 * Trên máy tính: xếp trên một vòng tròn quanh lõi NOOI. Trên điện thoại: lưới icon 3 cột.
 *
 * Thêm/bớt ứng dụng: chỉ sửa mảng HE_SINH_THAI bên dưới (màu, icon, đường dẫn).
 * THỨ TỰ TRÊN VÒNG (chốt theo yêu cầu Ngài An): tính từ đỉnh (12 giờ) đi theo chiều
 * kim đồng hồ — NOOI AI (đỉnh) → NOOI WELL → NOOI Forest → eKID → NOOI Vườn (đáy)
 * → NOOI GIS → NOOI OPC → NOOI Tech. Mảng phải giữ đúng thứ tự này.
 */
type UngDung = {
  ma: string;
  ten: string;
  moTa: string;
  href: string;
  external?: boolean;
  Icon: LucideIcon;
  /** hai đầu gradient của icon app */
  mau: [string, string];
  /** màu quầng sáng khi hover */
  quang: string;
};

export const HE_SINH_THAI: UngDung[] = [
  {
    ma: "ai",
    ten: "NOOI AI",
    moTa: "Đào tạo AI ứng dụng",
    href: "https://ai.nooi.net",
    external: true,
    Icon: Sparkles,
    mau: ["#22d3ee", "#7c3aed"],
    quang: "rgba(34,211,238,.45)",
  },
  {
    ma: "well",
    ten: "NOOI WELL",
    moTa: "Sức khỏe · dưỡng sinh",
    href: "https://well.nooi.net",
    external: true,
    Icon: HeartPulse,
    mau: ["#2dd4bf", "#0f766e"],
    quang: "rgba(45,212,191,.45)",
  },
  {
    ma: "forest",
    ten: "NOOI Forest",
    moTa: "Săn mây · Dưới tán rừng",
    href: "https://forest.nooi.net",
    external: true,
    Icon: TreePine,
    mau: ["#84cc16", "#3f6212"],
    quang: "rgba(132,204,22,.45)",
  },
  {
    ma: "ekid",
    ten: "eKid",
    moTa: "Bạn học AI của bé",
    href: "https://ekid.nooi.net",
    external: true,
    Icon: GraduationCap,
    mau: ["#fb923c", "#ea580c"],
    quang: "rgba(251,146,60,.45)",
  },
  {
    ma: "vuon",
    ten: "NOOI Vườn",
    moTa: "Gieo việc · nhận hạt",
    href: "https://vuon.nooi.net",
    external: true,
    Icon: Sprout,
    mau: ["#34d399", "#047857"],
    quang: "rgba(52,211,153,.45)",
  },
  {
    ma: "gis",
    ten: "NOOI GIS",
    moTa: "Bản đồ đất · quy hoạch",
    href: "https://gis.nooi.net",
    external: true,
    Icon: MapIcon,
    mau: ["#4ade80", "#15803d"],
    quang: "rgba(74,222,128,.45)",
  },
  {
    ma: "opc",
    ten: "NOOI OPC",
    moTa: "One-Person Company · 3 cấp độ",
    href: "https://opc.nooi.net",
    external: true,
    Icon: Compass,
    mau: ["#facc15", "#b45309"],
    quang: "rgba(250,204,21,.45)",
  },
  {
    ma: "tech",
    ten: "NOOI Tech",
    moTa: "Phần mềm vận hành & AI",
    href: "https://tech.nooi.net",
    external: true,
    Icon: Cpu,
    mau: ["#FF2D55", "#C8102E"],
    quang: "rgba(255,45,85,.45)",
  },
];

/** Vòng tròn đa sắc (conic gradient) dạng viền mảnh, quay chậm. */
function VongCauVong({
  day = 2,
  quay = true,
  className = "",
  style,
}: {
  day?: number;
  quay?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const mask = `radial-gradient(farthest-side, transparent calc(100% - ${day}px), #000 calc(100% - ${day}px))`;
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute rounded-full ${quay ? "hst-spin" : ""} ${className}`}
      style={{
        background:
          "conic-gradient(from 0deg, #22d3ee, #3b82f6, #8b5cf6, #f472b6, #fb923c, #facc15, #34d399, #22d3ee)",
        WebkitMask: mask,
        mask,
        ...style,
      }}
    />
  );
}

/** Icon app kiểu iOS: squircle bo ~24%, gradient, viền sáng mảnh, bóng mềm. */
function AppIcon({ app, size = 64 }: { app: UngDung; size?: number }) {
  const { Icon, mau, quang, ten, moTa } = app;
  const iconSize = Math.round(size * 0.46);
  return (
    <span
      className="relative inline-flex items-center justify-center overflow-hidden text-white transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-[1.07]"
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.255),
        background: `linear-gradient(150deg, ${mau[0]} 0%, ${mau[1]} 100%)`,
        boxShadow: `0 10px 24px -8px ${quang}, inset 0 1px 0 rgba(255,255,255,.38), inset 0 -10px 18px rgba(0,0,0,.22), 0 0 0 1px rgba(255,255,255,.12)`,
      }}
      aria-hidden="true"
    >
      <span
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 28% 0%, rgba(255,255,255,.34) 0%, rgba(255,255,255,0) 58%)",
        }}
      />
      <Icon size={iconSize} strokeWidth={1.9} className="relative drop-shadow-[0_1px_2px_rgba(0,0,0,.28)]" />
      <span className="sr-only">{ten} — {moTa}</span>
    </span>
  );
}

function TheUngDung({
  app,
  className = "",
  size = 64,
  label = true,
}: {
  app: UngDung;
  className?: string;
  size?: number;
  label?: boolean;
}) {
  const noiDung = (
    <>
      <AppIcon app={app} size={size} />
      {label ? (
        <span className="mt-2 block max-w-[104px] truncate text-center text-[12px] font-medium leading-tight text-foreground/90">
          {app.ten}
        </span>
      ) : null}
    </>
  );
  const cls = `group flex flex-col items-center outline-none ${className}`;
  return app.external ? (
    <a
      href={app.href}
      target="_blank"
      rel="noopener noreferrer"
      data-track={`hesinhthai-${app.ma}`}
      title={`${app.ten} — ${app.moTa}`}
      aria-label={`${app.ten} — ${app.moTa}`}
      className={cls}
    >
      {noiDung}
    </a>
  ) : (
    <Link
      href={app.href}
      data-track={`hesinhthai-${app.ma}`}
      title={`${app.ten} — ${app.moTa}`}
      aria-label={`${app.ten} — ${app.moTa}`}
      className={cls}
    >
      {noiDung}
    </Link>
  );
}

export function HeSinhThai() {
  const n = HE_SINH_THAI.length;
  // Bán kính vòng tròn tính theo % cạnh khung vuông (8 phân hệ → chia đều 45°)
  const R = 34;
  return (
    <section id="he-sinh-thai" className="relative overflow-hidden px-5 py-16 md:py-24">
      {/* quầng sáng nền */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,.35) 0%, rgba(232,160,15,.14) 42%, rgba(0,0,0,0) 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col items-center text-center">
          <p className="mb-3 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            Một tài khoản · cả hệ sinh thái
          </p>
          <h2 className="text-3xl font-bold md:text-4xl">Hệ sinh thái NOOI</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Mọi ứng dụng và phân hệ của NOOI xoay quanh một NOOI ID duy nhất — đăng nhập một lần,
            dùng chung khắp hệ sinh thái.
          </p>
        </div>

        {/* ---------- Máy tính: sơ đồ vòng tròn ---------- */}
        <div className="relative mx-auto hidden aspect-square w-full max-w-[640px] md:block">
          {/* Vòng kết nối đi xuyên TÂM các icon app: bán kính R = 34% ⇒ khung tròn inset = 50% − 34% = 16% */}
          <VongCauVong
            day={2.4}
            className="inset-[16%] opacity-60"
            style={{ animationDuration: "90s", filter: "drop-shadow(0 0 10px rgba(34,211,238,.35))" }}
          />
          <div
            aria-hidden
            className="absolute inset-[24%] rounded-full opacity-80"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(232,160,15,.12) 0%, rgba(139,92,246,.12) 42%, rgba(34,211,238,.06) 58%, rgba(0,0,0,0) 72%)",
            }}
          />

          {/* lõi NOOI */}
          <Link
            href="/"
            aria-label="NOOI — trang chủ"
            className="group absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
          >
            <span className="relative flex h-[150px] w-[150px] items-center justify-center">
              <VongCauVong
                day={18}
                className="-inset-7 opacity-70 blur-[10px]"
                style={{ animationDuration: "18s" }}
              />
              <VongCauVong
                day={3}
                className="-inset-[5px]"
                style={{ animationDuration: "12s", filter: "drop-shadow(0 0 12px rgba(34,211,238,.6))" }}
              />
              <span
                className="relative flex h-[150px] w-[150px] items-center justify-center rounded-full border border-white/20 bg-[#1a0a2e]/85 backdrop-blur-md transition-transform duration-300 group-hover:scale-[1.04]"
                style={{
                  boxShadow:
                    "0 0 0 10px rgba(255,255,255,.03), 0 0 44px -8px rgba(34,211,238,.55), 0 24px 66px -16px rgba(244,114,182,.42), inset 0 1px 0 rgba(255,255,255,.25)",
                }}
              >
                <NextImage
                  src="/brand/nooi-icon-v-white.png"
                  alt="NOOI"
                  width={108}
                  height={108}
                  priority
                  className="h-[104px] w-[104px] object-contain"
                />
              </span>
            </span>
            <span className="mt-4 text-[13px] font-semibold tracking-[0.18em] text-white/85">
              NOOI ID
            </span>
          </Link>

          {/* các icon trên vòng tròn */}
          {HE_SINH_THAI.map((app, i) => {
            const goc = -Math.PI / 2 + (i * 2 * Math.PI) / n;
            const x = 50 + R * Math.cos(goc);
            const y = 50 + R * Math.sin(goc);
            return (
              <div
                key={app.ma}
                className="absolute z-10"
                style={{ left: `${x}%`, top: `${y}%`, width: "104px", transform: "translate(-52px, -32px)" }}
              >
                <TheUngDung app={app} size={64} />
              </div>
            );
          })}
        </div>

        {/* ---------- Điện thoại: lưới icon kiểu màn hình chính ---------- */}
        <div className="md:hidden">
          <div className="mb-8 flex flex-col items-center">
            <span className="relative flex h-24 w-24 items-center justify-center">
              <VongCauVong day={14} className="-inset-5 opacity-70 blur-[8px]" style={{ animationDuration: "16s" }} />
              <VongCauVong day={2.5} className="-inset-1" style={{ animationDuration: "12s", filter: "drop-shadow(0 0 10px rgba(34,211,238,.55))" }} />
              <span
                className="relative flex h-24 w-24 items-center justify-center rounded-full border border-white/20 bg-[#1a0a2e]/85"
                style={{ boxShadow: "0 18px 44px -16px rgba(232,160,15,.5), 0 0 34px -10px rgba(34,211,238,.5)" }}
              >
                <NextImage
                  src="/brand/nooi-icon-v-white.png"
                  alt="NOOI"
                  width={72}
                  height={72}
                  className="h-[68px] w-[68px] object-contain"
                />
              </span>
            </span>
            <span className="mt-3 text-[12px] font-semibold tracking-[0.18em] text-white/80">
              NOOI ID
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-6">
            {HE_SINH_THAI.map((app) => (
              <TheUngDung key={app.ma} app={app} size={62} />
            ))}
          </div>
        </div>

        <p className="mt-10 text-center text-xs leading-relaxed text-muted-foreground">
          Vòng tròn này chỉ gồm các phân hệ ứng dụng riêng và dự án trọng điểm NOOI Forest.
          Kho tri thức, thư viện ảnh, video, chuyên gia, tiện ích và Trà Nối thuộc NOOI tổng — xem thêm ở{" "}
          <Link href="#phan-he" className="text-primary underline underline-offset-4 hover:opacity-80">
            Sáu cửa vào NOOI
          </Link>{" "}
          phía trên.
        </p>
      </div>
    </section>
  );
}
