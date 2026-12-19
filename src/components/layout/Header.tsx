'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/brand/Logo';
import { createClient } from '@/lib/supabase/client';
import { coHopDangNhap, moHopDangNhap } from '@/lib/dang-nhap-nhanh';
import { Menu, X, LayoutDashboard, LogOut } from 'lucide-react';
import { PHAN_HE, MENU_GIOI_THIEU } from '@/lib/phan-he';

/**
 * MENU CHÍNH = SÁU PHÂN HỆ (phương án A, chốt 26/11/2026).
 *
 * Vì sao không trộn mục giới thiệu vào đây nữa: menu là để ĐI ĐÂU, không phải để đọc giới
 * thiệu. “Tính năng / Công nghệ / Đội ngũ / Liên hệ” là các khối ngay trên trang chủ (và
 * nằm trong menu xổ của điện thoại + chân trang), nên khách luôn thấy mà không chiếm chỗ.
 *
 * Đường dẫn phải TUYỆT ĐỐI (có dấu / ở đầu): menu này hiện trên mọi trang, nếu để
 * '#features' thì từ /video hay /gallery trình duyệt hiểu thành /video#features —
 * không có phần tử nào tên đó nên bấm vào không nhảy tới đâu cả.
 */
// Menu chính: 6 phân hệ — thay “Chuyên gia” bằng “Hệ sinh thái” (Chuyên gia đã chuyển
// xuống chân trang, vẫn nằm trong PHAN_HE nên chân trang + khối “Sáu cửa vào” giữ nguyên).
const NAV_ITEMS = PHAN_HE.flatMap((p) =>
  p.ma === 'chuyen-gia'
    ? [{ label: 'Hệ sinh thái', href: '/#he-sinh-thai' }]
    : [{ label: p.ten, href: p.href }],
);

export function Header({ initialSession = false }: { initialSession?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [session, setSession] = useState<boolean | null>(initialSession ? true : null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  // Trên host OPC Center, "Dashboard" phải về trang chủ OPC (rewrite /opc),
  // không phải /app của nooi.net.
  const [dashboardHref, setDashboardHref] = useState("/app");
  useEffect(() => {
    if (window.location.hostname === "opc.nooi.net") setDashboardHref("/");
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const supabase = createClient();

    // Đọc session ngay lập tức
    supabase.auth.getSession().then(({ data }) => {
      setSession(!!data.session);
      setUserEmail(data.session?.user?.email ?? null);
    });

    // Lắng nghe thay đổi auth (login/logout)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(!!session);
      setUserEmail(session?.user?.email ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const displayName = userEmail?.split('@')[0] ?? '';

  /**
   * Bấm "Đăng nhập": mở hộp đăng nhập nhanh NGAY TẠI TRANG thay vì chuyển sang /login.
   * Trả về false khi phải điều hướng như cũ (đang ở /login hoặc /signup, hoặc chưa gắn hộp).
   */
  const moDangNhapNhanh = useCallback(() => {
    setMobileOpen(false);
    const duongDan = typeof window !== 'undefined' ? window.location.pathname : '';
    if (duongDan.startsWith('/login') || duongDan.startsWith('/signup')) return false;
    if (!coHopDangNhap()) return false;
    moHopDangNhap({
      lyDo: 'Đăng nhập để lưu bài, xem trọn bộ bài giảng và nhận lộ trình riêng.',
    });
    return true;
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-background/80 backdrop-blur-xl border-b border-border'
          : 'bg-transparent',
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-5 py-2.5">
        {/* Logo */}
        <Logo variant="horizontal" theme="dark" />

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          {session === null ? (
            <div className="w-20 h-8 animate-pulse rounded-md bg-muted" />
          ) : session ? (
            <>
              <span className="text-xs text-muted-foreground truncate max-w-[120px]">
                {displayName}
              </span>
              <Link
                href={dashboardHref}
                className="inline-flex items-center gap-1.5 rounded-lg bg-primary/10 border border-primary/20 text-primary px-4 py-1.5 text-sm font-medium hover:bg-primary/20 transition-all"
              >
                <LayoutDashboard size={15} />
                Dashboard
              </Link>
              <form action="/auth/logout" method="POST">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 rounded-lg text-sm text-muted-foreground hover:text-destructive transition-colors px-2 py-1.5"
                  title="Đăng xuất"
                >
                  <LogOut size={15} />
                </button>
              </form>
            </>
          ) : (
            <>
              <Link
                href="/login"
                onClick={(e) => {
                  if (moDangNhapNhanh()) e.preventDefault();
                }}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Đăng nhập
              </Link>
              <Link
                href="/signup"
                className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-5 py-2 text-sm font-medium hover:brightness-110 transition-all shadow-lg shadow-primary/20"
              >
                Bắt đầu ngay
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-muted-foreground hover:text-foreground"
          aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-xl">
          <nav className="flex flex-col px-5 py-4 gap-4">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors py-1"
              >
                {item.label}
              </Link>
            ))}

            {/* Nhóm giới thiệu — chỉ có trên điện thoại, nơi menu ngang không hiện. */}
            <p className="pt-1 text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground/70">
              Về NOOI
            </p>
            {MENU_GIOI_THIEU.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors py-1"
              >
                {item.label}
              </Link>
            ))}

            <hr className="border-border" />
            {session === null ? (
              <div className="w-20 h-6 animate-pulse rounded bg-muted" />
            ) : session ? (
              <>
                <Link
                  href={dashboardHref}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-2 text-sm text-primary font-medium py-1"
                >
                  <LayoutDashboard size={16} />
                  Dashboard
                </Link>
                <form action="/auth/logout" method="POST">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-destructive py-1"
                  >
                    <LogOut size={16} />
                    Đăng xuất
                  </button>
                </form>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={(e) => {
                    if (moDangNhapNhanh()) e.preventDefault();
                  }}
                  className="text-sm text-muted-foreground hover:text-foreground py-1"
                >
                  Đăng nhập
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium"
                >
                  Bắt đầu ngay
                </Link>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
