import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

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
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-4 px-5 sm:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-sm font-bold text-primary">
              NT
            </span>
            <span className="text-sm font-semibold tracking-tight sm:text-base">
              NOOI <span className="text-primary">Tech</span>
            </span>
          </Link>

          <nav className="ml-auto hidden items-center gap-6 md:flex">
            {MENU.map((d) => (
              <Link
                key={d.href}
                href={d.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {d.ten}
              </Link>
            ))}
          </nav>

          <Link
            href="/kham"
            className="ml-auto hidden items-center rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:text-sm md:ml-0 md:inline-flex"
          >
            Đặt khám 48 giờ
          </Link>
        </div>

        <nav className="-mb-px flex gap-5 overflow-x-auto border-t border-border px-5 py-2.5 md:hidden">
          {MENU.map((d) => (
            <Link
              key={d.href}
              href={d.href}
              className="whitespace-nowrap text-xs text-muted-foreground"
            >
              {d.ngan}
            </Link>
          ))}
          <Link href="/kham" className="whitespace-nowrap text-xs font-medium text-primary">
            Khám 48 giờ
          </Link>
        </nav>
      </header>

      <main>{children}</main>

      <footer className="mt-20 border-t border-border bg-card/30">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          <div>
            <p className="text-sm font-semibold">
              NOOI <span className="text-primary">Tech</span>
            </p>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Trung tâm công nghệ của hệ sinh thái NOOI. Gia công phần mềm vận hành, đồng hành đầu tư
              và hợp tác khai thác sản phẩm cùng đối tác.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
              Dịch vụ – Sản phẩm
            </p>
            <ul className="mt-3 space-y-2">
              {DICH_VU_FOOTER.map((d) => (
                <li key={d.href}>
                  <Link href={d.href} className="text-xs text-muted-foreground hover:text-primary">
                    {d.ten}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
              Hệ sinh thái
            </p>
            <ul className="mt-3 space-y-2">
              <li>
                <a href="https://nooi.net" className="text-xs text-muted-foreground hover:text-primary">
                  nooi.net — giáo dục & chuyển hoá
                </a>
              </li>
              <li>
                <a href="https://ekid.nooi.net" className="text-xs text-muted-foreground hover:text-primary">
                  eKid — học tập cho con
                </a>
              </li>
              <li>
                <a href="https://gis.nooi.net" className="text-xs text-muted-foreground hover:text-primary">
                  gis.nooi.net — bản đồ số
                </a>
              </li>
              <li>
                <a href="https://opc.nooi.net" className="text-xs text-muted-foreground hover:text-primary">
                  opc.nooi.net — vận hành trung tâm
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
              Liên hệ
            </p>
            <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
              <li>
                <a href="mailto:hi@nooi.net" className="hover:text-primary">
                  hi@nooi.net
                </a>
              </li>
              <li>Làm việc giờ Việt Nam, thứ 2 – thứ 7</li>
              <li>Một tài khoản NOOI dùng cho toàn hệ sinh thái</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-5 text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p>© {new Date().getFullYear()} NOOI. Mã nguồn thuộc về khách hàng sau khi bàn giao.</p>
            <a href="https://nooi.net" className="hover:text-primary">
              Về nooi.net →
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
