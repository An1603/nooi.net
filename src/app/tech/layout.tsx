import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Be_Vietnam_Pro, Source_Serif_4 } from "next/font/google";

const techSans = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-tech-sans",
  display: "swap",
});

const techSerif = Source_Serif_4({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-tech-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tech.nooi.net"),
  title: {
    default: "NOOI Tech — Trung tâm công nghệ của hệ sinh thái NOOI",
    template: "%s | NOOI Tech",
  },
  description:
    "NOOI Tech là trung tâm công nghệ của hệ sinh thái NOOI: nhận gia công phần mềm vận hành, đồng hành đầu tư và hợp tác khai thác sản phẩm. Bàn giao mã nguồn, bản chạy mỗi tuần.",
  keywords: [
    "NOOI Tech", "gia công phần mềm", "đầu tư phần mềm", "hợp tác công nghệ",
    "phần mềm quản lý bán hàng", "quản lý đại lý", "đối soát COD", "quản lý vận hành nội bộ",
    "AI quản trị", "chuyển đổi số doanh nghiệp",
  ],
  openGraph: {
    title: "NOOI Tech — Trung tâm công nghệ của hệ sinh thái NOOI",
    description:
      "Gia công, đầu tư, hợp tác: phần mềm bán hàng – đại lý, đơn hàng – vận chuyển, vận hành nội bộ có AI.",
    locale: "vi_VN",
    type: "website",
    siteName: "NOOI Tech",
  },
  robots: { index: true, follow: true },
};

const MENU = [
  { href: "/dich-vu", ten: "Dịch vụ – Sản phẩm", ngan: "Dịch vụ" },
  { href: "/#quy-trinh", ten: "Cách làm việc", ngan: "Cách làm" },
  { href: "/#da-xay", ten: "Đã và đang xây", ngan: "Đã xây" },
];

const DICH_VU_FOOTER = [
  { href: "/kham", ten: "Khám sức khoẻ AI 48 giờ" },
  { href: "/dich-vu", ten: "Tất cả dịch vụ & sản phẩm" },
  { href: "/ban-hang-dai-ly", ten: "Bán hàng & chính sách đại lý" },
  { href: "/don-hang-logistics", ten: "Lên đơn & vận chuyển" },
  { href: "/van-hanh-ai", ten: "Vận hành nội bộ & AI" },
];

export default function TechLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className={`tech-world ${techSans.variable} ${techSerif.variable} relative min-h-screen bg-background text-foreground antialiased`}
    >
      <div aria-hidden className="tech-world-bg">
        <span className="tech-orb tech-orb-1" />
        <span className="tech-orb tech-orb-2" />
        <span className="tech-orb tech-orb-3" />
        <span className="tech-orb tech-orb-4" />
        <span className="tech-grid-bg" />
      </div>

      <div className="relative z-10">
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#1B1647]/78 backdrop-blur-xl">
          <div className="mx-auto flex h-[68px] w-full max-w-6xl items-center gap-4 px-5 sm:px-8">
            <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="NOOI Tech — trang chủ">
              <span
                className="flex h-8 w-8 items-center justify-center rounded-[10px] text-[11px] font-extrabold tracking-tight text-[#06222B]"
                style={{
                  background: "linear-gradient(140deg, #22D3EE 0%, #8B5CF6 100%)",
                  boxShadow: "0 0 22px -6px rgba(34,211,238,.65), inset 0 1px 0 rgba(255,255,255,.4)",
                }}
              >
                NT
              </span>
              <span className="text-[15px] font-bold tracking-tight text-foreground sm:text-base">
                NOOI <span className="tech-em">Tech</span>
              </span>
            </Link>

            <nav className="ml-auto hidden items-center gap-7 md:flex">
              {MENU.map((d) => (
                <Link
                  key={d.href}
                  href={d.href}
                  className="relative text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {d.ten}
                </Link>
              ))}
            </nav>

            <Link
              href="/kham"
              className="tech-btn-primary ml-auto hidden items-center rounded-full px-4 py-2 text-xs font-bold tracking-tight transition-all sm:text-[13px] md:ml-0 md:inline-flex"
            >
              Đặt khám 48 giờ →
            </Link>
          </div>

          <nav className="-mb-px flex gap-5 overflow-x-auto border-t border-white/10 px-5 py-2.5 md:hidden">
            {MENU.map((d) => (
              <Link
                key={d.href}
                href={d.href}
                className="whitespace-nowrap text-xs text-muted-foreground"
              >
                {d.ngan}
              </Link>
            ))}
            <Link href="/kham" className="whitespace-nowrap text-xs font-semibold text-primary">
              Khám 48 giờ
            </Link>
          </nav>
        </header>

        <main>{children}</main>

        <footer className="relative mt-20 border-t border-white/10 bg-[#141037]/60">
          <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
            <div>
              <p className="flex items-center gap-2 text-sm font-bold tracking-tight">
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-[8px] text-[10px] font-extrabold text-[#06222B]"
                  style={{ background: "linear-gradient(140deg, #22D3EE 0%, #8B5CF6 100%)" }}
                >
                  NT
                </span>
                NOOI <span className="tech-em">Tech</span>
              </p>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                Trung tâm công nghệ của hệ sinh thái NOOI. Gia công phần mềm vận hành, đồng hành đầu tư
                và hợp tác khai thác sản phẩm cùng đối tác.
              </p>
              <p className="tech-label mt-5 !text-[10px]">Nối công nghệ vào việc thật</p>
            </div>

            <div>
              <p className="tech-label !text-[10px]">Dịch vụ – Sản phẩm</p>
              <ul className="mt-4 space-y-2.5">
                {DICH_VU_FOOTER.map((d) => (
                  <li key={d.href}>
                    <Link href={d.href} className="text-xs text-muted-foreground transition-colors hover:text-primary">
                      {d.ten}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="tech-label !text-[10px]">Hệ sinh thái</p>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a href="https://nooi.net" className="text-xs text-muted-foreground transition-colors hover:text-primary">
                    nooi.net — giáo dục &amp; chuyển hoá
                  </a>
                </li>
                <li>
                  <a href="https://ai.nooi.net" className="text-xs text-muted-foreground transition-colors hover:text-primary">
                    ai.nooi.net — đào tạo AI ứng dụng
                  </a>
                </li>
                <li>
                  <a href="https://ekid.nooi.net" className="text-xs text-muted-foreground transition-colors hover:text-primary">
                    eKid — học tập cho con
                  </a>
                </li>
                <li>
                  <a href="https://gis.nooi.net" className="text-xs text-muted-foreground transition-colors hover:text-primary">
                    gis.nooi.net — bản đồ số
                  </a>
                </li>
                <li>
                  <a href="https://opc.nooi.net" className="text-xs text-muted-foreground transition-colors hover:text-primary">
                    opc.nooi.net — vận hành trung tâm
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="tech-label !text-[10px]">Liên hệ</p>
              <ul className="mt-4 space-y-2.5 text-xs text-muted-foreground">
                <li>
                  <a href="mailto:hi@nooi.net" className="transition-colors hover:text-primary">
                    hi@nooi.net
                  </a>
                </li>
                <li>Làm việc giờ Việt Nam, thứ 2 – thứ 7</li>
                <li>Một tài khoản NOOI dùng cho toàn hệ sinh thái</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-5 text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <p>© {new Date().getFullYear()} NOOI. Mã nguồn thuộc về khách hàng sau khi bàn giao.</p>
              <a href="https://nooi.net" className="transition-colors hover:text-primary">
                Về nooi.net →
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
