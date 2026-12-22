import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { ArrowRight, Sparkles } from "lucide-react";
import { Be_Vietnam_Pro, Source_Serif_4 } from "next/font/google";

const opcSans = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-tech-sans",
  display: "swap",
});

const opcSerif = Source_Serif_4({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-tech-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "NOOI OPC — Từ ý tưởng đến doanh nghiệp vận hành",
    template: "%s · NOOI OPC",
  },
  icons: { icon: "/brand/nooi-opc-icon.png", apple: "/brand/nooi-opc-icon.png" },
  description:
    "OPC Center giúp người làm kinh doanh một mình chẩn đoán điểm nghẽn, chọn đúng việc tiếp theo và có người đồng hành. Ba cấp độ, mười sản phẩm, online toàn quốc và offline tại NOOI Forest.",
  robots: { index: true, follow: true },
  openGraph: {
    title: "OPC Center — Từ ý tưởng đến doanh nghiệp vận hành",
    description:
      "Chẩn đoán miễn phí, lộ trình theo 3 cấp độ, đồng hành thật. Online toàn quốc và offline tại NOOI Forest.",
    type: "website",
    locale: "vi_VN",
  },
};

export const dynamic = "force-dynamic";

function hopLeHost(host: string): boolean {
  if (host === "opc.nooi.net") return true;
  return process.env.NODE_ENV !== "production" && (host.startsWith("localhost") || host.startsWith("127.0.0.1"));
}

export default async function OpcPublicLayout({ children }: { children: ReactNode }) {
  const host = (await headers()).get("host") || "";
  if (!hopLeHost(host)) notFound();

  return (
    <div
      className={`opc-world ${opcSans.variable} ${opcSerif.variable} relative min-h-screen bg-[#12081F] text-[#F5EFE6] antialiased`}
    >
      <div aria-hidden className="opc-world-bg">
        <span className="opc-orb opc-orb-1" />
        <span className="opc-orb opc-orb-2" />
        <span className="opc-orb opc-orb-3" />
        <span className="opc-orb opc-orb-4" />
        <span className="opc-grid-bg" />
      </div>

      <div className="relative z-10">
        <header className="sticky top-0 z-50 border-b border-white/10 bg-[#12081F]/78 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-6">
            <Link href="/" className="group flex items-center" aria-label="NOOI OPC — về trang chủ">
              <img
                src="/brand/nooi-opc-logo-toi.png"
                alt="NOOI OPC"
                className="h-[34px] w-auto md:h-[38px]"
              />
            </Link>

          <nav className="hidden items-center gap-3 text-[11px] font-semibold text-[#C9BCD7] md:flex lg:gap-6 lg:text-xs">
            <Link href="/goi" className="transition-colors hover:text-[#F5EFE6]">
              Sản phẩm
            </Link>
            <Link href="/#gia-tri" className="transition-colors hover:text-[#F5EFE6]">
              Giá trị
            </Link>
            <Link href="/#cach-hoat-dong" className="transition-colors hover:text-[#F5EFE6]">
              Cách hoạt động
            </Link>
            <Link href="/#forest" className="transition-colors hover:text-[#F5EFE6]">
              NOOI Forest
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="inline-flex rounded-xl px-2.5 py-2 text-xs font-semibold text-[#C9BCD7] transition-colors hover:bg-white/5 hover:text-[#F5EFE6]"
            >
              Đăng nhập
            </Link>
            <Link
              href="/chan-doan"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#C8943E] px-3 py-2.5 text-xs font-bold text-[#160B22] transition-colors hover:bg-[#E8C07A]"
            >
              Chẩn đoán<span className="hidden sm:inline"> miễn phí</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </header>

      {children}

      <footer className="border-t border-white/10 bg-[#0D0616]/70">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3 md:px-6">
          <div>
            <p>
              <img src="/brand/nooi-opc-logo-toi.png" alt="NOOI OPC" className="h-[30px] w-auto" />
            </p>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#9A88AD]">
              Hệ sinh thái giáo dục trải nghiệm và chuyển hóa dành cho người làm kinh doanh một mình — online toàn quốc,
              offline tại NOOI Forest.
            </p>
          </div>
          <div className="text-xs">
            <p className="font-semibold uppercase tracking-[0.14em] text-[#C9BCD7]">Khám phá</p>
            <div className="mt-3 grid gap-2 text-[#9A88AD]">
              <Link href="/goi" className="hover:text-[#F5EFE6]">Sản phẩm &amp; giá</Link>
              <Link href="/chan-doan" className="hover:text-[#F5EFE6]">Chẩn đoán 10 câu</Link>
              <Link href="/#cach-hoat-dong" className="hover:text-[#F5EFE6]">Cách OPC hoạt động</Link>
              <Link href="/#forest" className="hover:text-[#F5EFE6]">NOOI Forest</Link>
            </div>
          </div>
          <div className="text-xs">
            <p className="font-semibold uppercase tracking-[0.14em] text-[#C9BCD7]">Bắt đầu</p>
            <div className="mt-3 grid gap-2 text-[#9A88AD]">
              <Link href="/chan-doan" className="hover:text-[#F5EFE6]">Nhận bản chẩn đoán</Link>
              <Link href="/dat-mua/chuan-hoa" className="hover:text-[#F5EFE6]">Đặt mua Chuẩn hóa</Link>
              <Link href="/dat-mua/pro" className="hover:text-[#F5EFE6]">Đặt mua Đồng hành Pro</Link>
              <Link href="/login" className="hover:text-[#F5EFE6]">Đăng nhập thành viên</Link>
            </div>
          </div>
        </div>
        <div className="border-t border-white/5 px-4 py-4 text-center text-[11px] text-[#6F5D80]">
          <span className="inline-flex flex-wrap items-center justify-center gap-1.5">
            <Sparkles size={12} />
            NOOI OPC · NOOI Group · 2026
            <span className="text-[#4B3D5A]">·</span>
            <a href="mailto:hi@nooi.net" className="hover:text-[#C9BCD7]">hi@nooi.net</a>
          </span>
        </div>
      </footer>
      </div>
    </div>
  );
}
