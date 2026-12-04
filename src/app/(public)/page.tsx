'use client';

import { useEffect, useRef, useState } from 'react';
import NextImage from 'next/image';
import Link from 'next/link';
import { useBrandUrl } from '@/components/brand/BrandProvider';
import { createClient } from '@/lib/supabase/client';
import { TechBackground } from '@/components/effects/TechBackground';
import { SauCuaVao } from '@/components/public/SauCuaVao';
import { DaiTrietLy } from '@/components/public/DaiTrietLy';
import { DoiNgu } from '@/components/public/DoiNgu';
import { PHAN_HE } from '@/lib/phan-he';
import {
  Sparkles,
  Brain,
  Video,
  BookOpen,
  ArrowUpRight,
  ChevronRight,
  Heart,
  Users,
  Compass,
  MessageCircle,
  Sun,
  Star,
  Leaf,
  LayoutDashboard,
} from 'lucide-react';

/* ───────────────────────────────────────────────
   Scroll reveal hook
   ─────────────────────────────────────────────── */
function useScrollReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, visible };
}

/* ───────────────────────────────────────────────
   Floating hexagons
   ─────────────────────────────────────────────── */
function FloatingHexagons() {
  const positions = [
    { t: '10%', l: '3%', s: 28, d: 0, o: 0.05 },
    { t: '50%', r: '4%', s: 22, d: 5, o: 0.04 },
    { t: '80%', l: '8%', s: 18, d: 3, o: 0.04 },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
      {positions.map((p, i) => (
        <svg
          key={i}
          className="absolute"
          style={{
            top: p.t, left: p.l, right: p.r,
            width: p.s, height: p.s,
            animation: `float ${8 + p.d}s ease-in-out infinite, hexagon-drift ${20 + p.d}s linear infinite`,
            animationDelay: `${p.d}s`,
            opacity: p.o,
          }}
          viewBox="0 0 100 100"
          fill="none"
        >
          <path
            d="M50 0L93.3 25V75L50 100L6.7 75V25Z"
            stroke="currentColor"
            strokeWidth="1"
            className="text-primary"
          />
        </svg>
      ))}
    </div>
  );
}

/* ───────────────────────────────────────────────
   Animated gradient orbs
   ─────────────────────────────────────────────── */
function GradientOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a0a2e] via-[#2a1a3e] to-[#1a0a2e]" />
      <div className="absolute top-[10%] left-[5%] w-[20rem] h-[20rem] rounded-full bg-gradient-to-br from-amber-500/20 to-pink-600/10 blur-[80px] animate-float" />
      <div className="absolute bottom-[15%] right-[8%] w-[22rem] h-[22rem] rounded-full bg-gradient-to-br from-violet-600/20 to-purple-700/10 blur-[90px] animate-float" style={{ animationDelay: '-4s' }} />
    </div>
  );
}

/* ───────────────────────────────────────────────
   3D Tilt card wrapper
   ─────────────────────────────────────────────── */
function TiltCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)';
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`transition-transform duration-200 ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {children}
    </div>
  );
}

/* ───────────────────────────────────────────────
   Section wrapper with reveal
   Hero Section
   ─────────────────────────────────────────────── */
function HeroSection({ loggedIn }: { loggedIn: boolean }) {
  const { ref, visible } = useScrollReveal(0.1);
  const logoWhiteUrl = useBrandUrl('logo-horizontal-white');

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-5 pt-24 pb-20 overflow-hidden">
      <GradientOrbs />
      <FloatingHexagons />
      <TechBackground />

      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
        {/* Logo */}
        <div className="mb-8 animate-slide-up opacity-0" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
          <div className="relative">
            <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-pink-500/15 via-purple-500/10 to-blue-500/15 blur-2xl animate-pulse-glow" />
            <NextImage
              src={logoWhiteUrl}
              alt="NOOI — Kết nối chuyển mình"
              width={326}
              height={150}
              className="h-16 w-auto"
              priority
            />
          </div>
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/8 text-emerald-400 text-xs mb-6 animate-slide-up opacity-0 backdrop-blur-sm"
          style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <Sparkles size={14} />
          Hành trình an nhiên
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight mb-4 animate-slide-up opacity-0"
          style={{ animationDelay: '0.3s', animationFillMode: 'forwards' }}>
          Kết nối{' '}
          <span className="text-gradient-aurora inline-block">chuyển mình</span>
        </h1>
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-6 animate-slide-up opacity-0"
          style={{ animationDelay: '0.35s', animationFillMode: 'forwards' }}>
          Thân khỏe —{' '}
          <span className="text-gradient-gold inline-block">Tâm minh</span>
        </h2>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed mb-10 animate-slide-up opacity-0"
          style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
          Kho trí tuệ bằng multimedia với các mentor, chuyên gia thân tâm
          kèm cặp, đồng hành cùng bạn trên hành trình{' '}
          <strong className="text-foreground">an nhiên, tự tại</strong>.
        </p>

        {/* CTA — conditional based on auth */}
        <div className="flex flex-col sm:flex-row gap-4 animate-slide-up opacity-0"
          style={{ animationDelay: '0.5s', animationFillMode: 'forwards' }}>
          {loggedIn ? (
            <Link
              href="/app"
              className="group relative inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-medium text-base overflow-hidden transition-all hover:brightness-110 hover:shadow-[0_0_40px_rgba(200,148,62,0.25)]"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <span className="relative z-10 flex items-center gap-2">
                <LayoutDashboard size={16} />
                Vào trang cá nhân
                <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          ) : (
            <Link
              href="/signup"
              className="group relative inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-medium text-base overflow-hidden transition-all hover:brightness-110 hover:shadow-[0_0_40px_rgba(200,148,62,0.25)]"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <span className="relative z-10 flex items-center gap-2">
                Bắt đầu hành trình
                <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          )}
          <Link
            href="#features"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl border border-border text-foreground font-medium text-base hover:bg-glass hover:border-muted-foreground/30 transition-all"
          >
            Khám phá thêm
            <ChevronRight size={16} />
          </Link>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 w-full max-w-2xl animate-slide-up opacity-0"
          style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}>
          {[
            { label: 'Chuyên gia thân tâm', value: '20+' },
            { label: 'Nội dung multimedia', value: '500+' },
            { label: 'Giờ thực hành', value: '10,000+' },
            { label: 'Học viên đồng hành', value: '5,000+' },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl font-bold text-gradient-gold">{s.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[11px] text-muted-foreground/50">Cuộn xuống</span>
        <div className="w-5 h-8 rounded-full border border-border flex items-start justify-center p-1 animate-bounce">
          <div className="w-1 h-2 rounded-full bg-muted-foreground/50" />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────────────────────────
   Features Section — NOOI real offerings
   ─────────────────────────────────────────────── */
const FEATURES = [
  {
    icon: BookOpen,
    title: 'Kho trí tuệ Multimedia',
    desc: 'Video, audio, tài liệu phong phú về thiền định, khí công, yoga, dinh dưỡng học và tâm lý học ứng dụng — tất cả trong một kho tri thức sống động.',
    color: 'from-amber-500/20 to-amber-500/5',
    border: 'hover:border-amber-500/20',
    accent: 'text-amber-400',
    glow: 'rgba(245, 158, 11, 0.15)',
  },
  {
    icon: Heart,
    title: 'Chuyên gia kèm cặp',
    desc: 'Đội ngũ mentor, chuyên gia thân tâm giàu kinh nghiệm đồng hành 1-1, thiết kế lộ trình cá nhân hóa — hỗ trợ bạn từng bước chuyển hóa.',
    color: 'from-rose-500/20 to-rose-500/5',
    border: 'hover:border-rose-500/20',
    accent: 'text-rose-400',
    glow: 'rgba(244, 63, 94, 0.15)',
  },
  {
    icon: Sun,
    title: 'Chuyển hóa thân tâm',
    desc: 'Các chương trình bài bản về thiền định, khí công dưỡng sinh, dinh dưỡng học chức năng và tâm lý học tích hợp — khoa học kết hợp thực hành.',
    color: 'from-emerald-500/20 to-emerald-500/5',
    border: 'hover:border-emerald-500/20',
    accent: 'text-emerald-400',
    glow: 'rgba(74, 173, 106, 0.15)',
  },
  {
    icon: MessageCircle,
    title: 'Trợ lý AI giọng nói',
    desc: 'Trò chuyện thời gian thực với AI bằng giọng nói tự nhiên — giải đáp thắc mắc, nhắc nhở thực hành, đồng hành 24/7 mọi lúc mọi nơi.',
    color: 'from-violet-500/20 to-violet-500/5',
    border: 'hover:border-violet-500/20',
    accent: 'text-violet-400',
    glow: 'rgba(139, 92, 246, 0.15)',
  },
  {
    icon: Compass,
    title: 'Du lịch chữa lành',
    desc: 'Healing tourism — những hành trình kết hợp thiên nhiên, thực hành thân tâm và sự hướng dẫn của chuyên gia để tái tạo năng lượng sống.',
    color: 'from-blue-500/20 to-blue-500/5',
    border: 'hover:border-blue-500/20',
    accent: 'text-blue-400',
    glow: 'rgba(59, 130, 246, 0.15)',
  },
  {
    icon: Users,
    title: 'Cộng đồng an nhiên',
    desc: 'Kết nối với những người cùng chí hướng trên hành trình tự tại — chia sẻ, học hỏi và lan tỏa năng lượng tích cực mỗi ngày.',
    color: 'from-cyan-500/20 to-cyan-500/5',
    border: 'hover:border-cyan-500/20',
    accent: 'text-cyan-400',
    glow: 'rgba(6, 182, 212, 0.15)',
  },
];

function FeaturesSection() {
  const { ref, visible } = useScrollReveal(0.1);

  return (
    <section id="features" className="relative py-24 px-5 overflow-hidden">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/25 bg-emerald-500/8 text-emerald-400 text-xs mb-4 backdrop-blur-sm">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <Sparkles size={12} />
            NOOI là gì?
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Hệ sinh thái{' '}
            <span className="text-gradient-gold">thân tâm</span>{' '}
            toàn diện
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Từ kho tri thức multimedia đến mentor kèm cặp, trợ lý AI và cộng đồng đồng hành —
            NOOI là người bạn trên hành trình an nhiên, tự tại của bạn.
          </p>
        </div>

        {/* Feature grid with tilt */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <TiltCard key={i}>
                <div
                  className={`group relative p-6 rounded-2xl border border-border bg-card/80 backdrop-blur-sm transition-all duration-300 ${f.border}`}
                  style={{
                    transitionDelay: `${i * 80}ms`,
                    opacity: visible ? 1 : 0,
                    transform: visible ? 'translateY(0)' : 'translateY(20px)',
                    transition: `all 0.5s ease-out ${i * 80}ms`,
                  }}
                >
                  {/* Hover glow */}
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{ boxShadow: `0 0 40px ${f.glow}` }}
                  />
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${f.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  <div className="relative z-10">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 ${f.accent}`}>
                      <Icon size={20} />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────────────────────────
   4 Trụ cột — THẤY · HIỂU · SỐNG · LAN TỎA
   ─────────────────────────────────────────────── */
const PILLARS = [
  {
    step: "01", title: "THẤY", sub: "Nhìn rõ",
    desc: "Quan sát bản thân và thực tại một cách trung thực, không phán xét. Nhận diện những khuôn mẫu tâm thức đang chi phối cuộc sống của bạn.",
    color: "text-amber-400", border: "border-amber-500/20", bg: "from-amber-500/10",
  },
  {
    step: "02", title: "HIỂU", sub: "Thấu triệt",
    desc: "Hiểu rõ nguyên nhân gốc rễ của khổ đau và vận hành của tâm trí. Tri thức được chuyển hóa thành trí tuệ qua chiêm nghiệm và phản tư.",
    color: "text-emerald-400", border: "border-emerald-500/20", bg: "from-emerald-500/10",
  },
  {
    step: "03", title: "SỐNG", sub: "Thực hành",
    desc: "Biến hiểu biết thành kỷ luật thực hành mỗi ngày. Thiền, nhật ký, quán chiếu — những công cụ chuyển hóa cụ thể cho đời sống hiện đại.",
    color: "text-blue-400", border: "border-blue-500/20", bg: "from-blue-500/10",
  },
  {
    step: "04", title: "LAN TỎA", sub: "Phụng sự",
    desc: "Khi đã chuyển hóa, bạn tự nhiên trở thành nguồn cảm hứng và sự an trú cho những người xung quanh — lan tỏa không bằng lời nói, mà bằng sự hiện diện.",
    color: "text-purple-400", border: "border-purple-500/20", bg: "from-purple-500/10",
  },
];

function PillarsSection({ loggedIn }: { loggedIn: boolean }) {
  const { ref, visible } = useScrollReveal(0.1);

  return (
    <section id="con-duong" className="relative py-24 px-5 overflow-hidden">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs mb-4 backdrop-blur-sm">
            <Compass size={12} />
            Con đường chuyển hóa
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Hành trình{' '}
            <span className="text-gradient-gold">4 bước</span>{' '}
            an nhiên
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Từ tỉnh thức đến phụng sự — một lộ trình chuyển hóa toàn diện được thiết kế dựa trên
            trí tuệ cổ xưa và tư duy hệ thống hiện đại.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {PILLARS.map((p, i) => (
            <TiltCard key={i}>
              <div
                className={`relative p-6 rounded-2xl border ${p.border} bg-card/60 backdrop-blur-sm transition-all duration-500 hover:scale-[1.02]`}
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0)' : 'translateY(30px)',
                  transition: `all 0.5s ease-out ${i * 120}ms`,
                }}
              >
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-b ${p.bg} to-transparent opacity-30`} />
                <div className="relative z-10">
                  <div className={`text-3xl font-bold ${p.color} mb-1`}>{p.step}</div>
                  <h3 className="text-xl font-bold mb-1">
                    {p.title}{' '}
                    <span className="text-sm text-muted-foreground font-normal">— {p.sub}</span>
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-3">{p.desc}</p>
                  {i < PILLARS.length - 1 && (
                    <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 text-muted-foreground/30">
                      <ChevronRight size={24} />
                    </div>
                  )}
                </div>
              </div>
            </TiltCard>
          ))}
        </div>

        <div className={`text-center mt-12 transition-all duration-700 delay-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <Link
            href={loggedIn ? "/app" : "/signup"}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-medium hover:brightness-110 transition-all"
          >
            {loggedIn ? "Vào trang cá nhân" : "Bắt đầu hành trình"}
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────────────────────────
   7 Tầng Chuyển Hóa — Condensed for landing
   ─────────────────────────────────────────────── */
const TIERS = [
  { n: 1, name: 'Ngủ Mê', keyword: 'MÊ', en: 'The Sleeper', color: '#a0745a', pop: '~60-70%', desc: 'Sống bằng phản xạ, bị dẫn dắt bởi bản năng mà không hay biết.' },
  { n: 2, name: 'Thức Tỉnh', keyword: 'NGỜ', en: 'The Awakener', color: '#c49a2a', pop: '~15-20%', desc: 'Bắt đầu nghi ngờ, nhận ra mình đang lặp lại một khuôn mẫu.' },
  { n: 3, name: 'Tìm Đường', keyword: 'KHÁT', en: 'The Seeker', color: '#d4a017', pop: '~8-12%', desc: 'Chủ động đi tìm — đọc sách, thiền, trị liệu. Dễ lạc trong kiến thức.' },
  { n: 4, name: 'Làm Chủ', keyword: 'CHỦ', en: 'The Owner', color: '#3a8a42', pop: '~2-4%', desc: 'Nhận trách nhiệm 100%. Thấy rõ và tháo gỡ khuôn mẫu vô thức.' },
  { n: 5, name: 'Dòng Chảy', keyword: 'TẠO', en: 'The Creator', color: '#2868a8', pop: 'Hiếm', desc: 'Sống từ bên trong ra. Nghĩ-nói-làm đồng nhất, không gồng mà mạnh.' },
  { n: 6, name: 'Hòa Nhập', keyword: 'HÒA', en: 'The Connected', color: '#7a30a0', pop: 'Cực hiếm', desc: 'Ranh giới "tôi" tan. Từ bi tự chảy, phụng sự như tay phải giúp tay trái.' },
  { n: 7, name: 'Giải Thoát', keyword: 'THOÁT', en: 'The Liberated', color: '#c8a45c', pop: 'Vài người/thế hệ', desc: 'Vượt khỏi tam giới. Niết Bàn — ngoài mọi khái niệm đối đãi.' },
];

function SevenTiersSection() {
  const { ref, visible } = useScrollReveal(0.08);

  return (
    <section className="relative py-24 px-5 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.015] to-transparent" />
      <div className="max-w-5xl mx-auto relative z-10" ref={ref}>
        {/* Header */}
        <div className={`text-center mb-14 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/25 bg-purple-500/8 text-purple-400 text-xs mb-4 backdrop-blur-sm">
            <Sparkles size={12} />
            Bản đồ chuyển hóa
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            7 Tầng{' '}
            <span className="text-gradient-gold">Chuyển Hóa</span>{' '}
            Con Người
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Từ ngủ mê đến giải thoát — bản đồ hành trình tỉnh thức
            dựa trên triết học Phật giáo, Lão giáo và tâm lý học hiện đại.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 hidden md:block"
            style={{ background: 'linear-gradient(to bottom, transparent, #a0745a40, #c49a2a40, #d4a01740, #3a8a4240, #2868a840, #7a30a040, #c8a45c40, transparent)' }}
          />
          {/* Mobile left line */}
          <div className="absolute left-5 top-0 bottom-0 w-px md:hidden"
            style={{ background: 'linear-gradient(to bottom, transparent, #a0745a40, #c49a2a40, #d4a01740, #3a8a4240, #2868a840, #7a30a040, #c8a45c40, transparent)' }}
          />

          {TIERS.map((tier, i) => {
            const isLeft = i % 2 === 0;
            return (
              <div
                key={tier.n}
                className={`relative flex items-start gap-4 md:gap-0 mb-6 last:mb-0 transition-all duration-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                style={{ transitionDelay: `${i * 80 + 200}ms` }}
              >
                {/* Mobile: dot on left line */}
                <div className="md:hidden shrink-0 w-10 flex flex-col items-center">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 bg-background relative z-10"
                    style={{ borderColor: tier.color, color: tier.color }}
                  >
                    {tier.n}
                  </div>
                </div>

                {/* Desktop layout */}
                <div className="hidden md:grid md:grid-cols-[1fr_48px_1fr] w-full items-start">
                  {/* Left content (for odd) or Right content (for even) */}
                  {isLeft ? (
                    <>
                      <div className="text-right pr-6">
                        <TierCard tier={tier} align="right" />
                      </div>
                      <div className="flex flex-col items-center">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 bg-background relative z-10"
                          style={{ borderColor: tier.color, color: tier.color }}
                        >
                          {tier.n}
                        </div>
                      </div>
                      <div className="pl-6 flex items-start">
                        <div className="flex items-center gap-2 mt-2">
                          <span
                            className="text-[11px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-full"
                            style={{ color: tier.color, background: `${tier.color}14`, border: `1px solid ${tier.color}26` }}
                          >
                            ◆ {tier.keyword}
                          </span>
                          <span className="text-xs text-muted-foreground">{tier.pop}</span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="text-right pr-6 flex items-start justify-end">
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xs text-muted-foreground">{tier.pop}</span>
                          <span
                            className="text-[11px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-full"
                            style={{ color: tier.color, background: `${tier.color}14`, border: `1px solid ${tier.color}26` }}
                          >
                            ◆ {tier.keyword}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col items-center">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 bg-background relative z-10"
                          style={{ borderColor: tier.color, color: tier.color }}
                        >
                          {tier.n}
                        </div>
                      </div>
                      <div className="pl-6">
                        <TierCard tier={tier} align="left" />
                      </div>
                    </>
                  )}
                </div>

                {/* Mobile content */}
                <div className="md:hidden flex-1 min-w-0">
                  <TierCard tier={tier} align="left" />
                  <span
                    className="inline-block text-[11px] font-semibold tracking-widest uppercase px-2 py-0.5 rounded-full mt-1.5"
                    style={{ color: tier.color, background: `${tier.color}14` }}
                  >
                    ◆ {tier.keyword} · {tier.pop}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className={`text-center mt-14 transition-all duration-700 delay-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <Link
            href="/app/the-chuyen-hoa/7-tang"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-border text-foreground font-medium hover:bg-glass hover:border-muted-foreground/30 transition-all"
          >
            Khám phá chi tiết 7 tầng
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function TierCard({ tier, align }: { tier: typeof TIERS[number]; align: 'left' | 'right' }) {
  return (
    <div className={align === 'right' ? 'text-right' : 'text-left'}>
      <div className="text-[11px] tracking-widest uppercase font-semibold mb-0.5" style={{ color: tier.color }}>
        Tầng {tier.n}
      </div>
      <h3 className="text-lg font-bold text-foreground leading-tight">{tier.name}</h3>
      <p className="text-[11px] text-muted-foreground/70 italic mb-1.5">{tier.en}</p>
      <p className="text-sm text-muted-foreground leading-relaxed">{tier.desc}</p>
    </div>
  );
}

/* ───────────────────────────────────────────────
   How NOOI Works Section
   ─────────────────────────────────────────────── */
const HOW_IT_WORKS = [
  { icon: Brain, label: 'AI đa tác tử', desc: '8 tác tử AI chuyên biệt hỗ trợ nghiên cứu, nội dung, chăm sóc — vận hành âm thầm phía sau' },
  { icon: Video, label: 'Kho multimedia', desc: 'Video bài giảng, audio thiền, tài liệu đọc — học mọi lúc, mọi nơi, trên mọi thiết bị' },
  { icon: MessageCircle, label: 'Kết nối chuyên gia', desc: 'Chat, video call, theo dõi tiến trình — mentor luôn bên bạn trên từng bước đường' },
  { icon: Star, label: 'Cá nhân hóa', desc: 'AI học hỏi từ bạn, gợi ý lộ trình phù hợp với thể trạng, tâm trạng và mục tiêu' },
];

function HowSection() {
  const { ref, visible } = useScrollReveal();

  // Mã neo phải là "tech" — menu "Công nghệ" trỏ tới /#tech (trước đây đặt là "how"
  // nên bấm vào menu không tìm thấy phần nào để nhảy tới).
  return (
    <section id="tech" className="relative py-24 px-5 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />

      <div className="max-w-6xl mx-auto relative z-10" ref={ref}>
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/20 bg-accent/5 text-accent text-xs mb-4 backdrop-blur-sm">
            <Leaf size={12} />
            Cách vận hành
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Công nghệ &{' '}
            <span className="text-gradient-ocean">con người</span>{' '}
            đồng hành
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            NOOI kết hợp sức mạnh AI tiên tiến với sự tận tâm của đội ngũ chuyên gia —
            tạo nên một hệ sinh thái học tập và chuyển hóa toàn diện.
          </p>
        </div>

        {/* Central node with orbiting cards */}
        <div className="relative mb-16">
          {/* Central node */}
          <div className="flex items-center justify-center mb-10">
            <div className="relative">
              <div className="absolute -inset-6 rounded-full border border-primary/10 animate-pulse-glow" style={{ animationDelay: '0s' }} />
              <div className="absolute -inset-10 rounded-full border border-accent/5 animate-pulse-glow" style={{ animationDelay: '1s' }} />
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-2xl shadow-primary/20 relative z-10">
                <Sun size={32} className="text-primary-foreground" />
              </div>
            </div>
          </div>

          {/* How-it-works cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {HOW_IT_WORKS.map((t, i) => {
              const Icon = t.icon;
              return (
                <TiltCard key={i}>
                  <div
                    className="relative flex flex-col items-center text-center p-5 rounded-xl glass glass-hover transition-all"
                    style={{
                      transitionDelay: `${i * 100}ms`,
                      opacity: visible ? 1 : 0,
                      transform: visible ? 'translateY(0)' : 'translateY(20px)',
                      transition: `all 0.5s ease-out ${i * 150}ms`,
                    }}
                  >
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${
                      i === 0 ? 'from-amber-500/20 to-amber-500/5 text-amber-400' :
                      i === 1 ? 'from-emerald-500/20 to-emerald-500/5 text-emerald-400' :
                      i === 2 ? 'from-blue-500/20 to-blue-500/5 text-blue-400' :
                      'from-violet-500/20 to-violet-500/5 text-violet-400'
                    } flex items-center justify-center mb-3`}>
                      <Icon size={18} />
                    </div>
                    <h4 className="text-sm font-semibold mb-1">{t.label}</h4>
                    <p className="text-xs text-muted-foreground">{t.desc}</p>
                  </div>
                </TiltCard>
              );
            })}
          </div>
        </div>

        {/* Divider hexagon row */}
        <div className="flex justify-center gap-3 opacity-20">
          {[...Array(7)].map((_, i) => (
            <svg
              key={i}
              className="w-4 h-4"
              viewBox="0 0 100 100"
              fill="none"
            >
              <path
                d="M50 5L90 30V70L50 95L10 70V30Z"
                stroke="currentColor"
                strokeWidth="2"
                className={i % 2 === 0 ? 'text-primary' : 'text-accent'}
              />
            </svg>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────────────────────────
   CTA Section
   ─────────────────────────────────────────────── */
function CTASection({ loggedIn }: { loggedIn: boolean }) {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="about" className="relative py-24 px-5">
      <div className="max-w-4xl mx-auto text-center" ref={ref}>
        <div className={`relative p-8 md:p-12 rounded-3xl bg-gradient-to-br from-emerald-950/50 via-teal-950/40 to-cyan-950/50 border border-emerald-500/15 overflow-hidden transition-all duration-700 ${visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          {/* Animated gradient border */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-emerald-500/20 via-teal-500/20 to-cyan-500/20 animate-pulse-glow" style={{ padding: '1px', WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude' }} />

          {/* Decorative hexagons */}
          <div className="absolute top-0 right-0 w-32 h-32 opacity-[0.04]">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <path d="M50 0L93.3 25V75L50 100L6.7 75V25Z" fill="currentColor" className="text-emerald-400" />
            </svg>
          </div>
          <div className="absolute bottom-0 left-0 w-24 h-24 opacity-[0.04]">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <path d="M50 0L93.3 25V75L50 100L6.7 75V25Z" fill="currentColor" className="text-teal-400" />
            </svg>
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Bắt đầu hành trình{' '}
              <span className="text-gradient-gold">an nhiên</span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-8">
              Tham gia cùng hàng ngàn người đang chuyển mình mỗi ngày —
              thân khỏe, tâm minh, sống an nhiên tự tại.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href={loggedIn ? "/app" : "/signup"}
                className="group relative inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-medium hover:brightness-110 transition-all shadow-lg shadow-primary/20 overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <span className="relative z-10 flex items-center gap-2">
                  {loggedIn ? "Vào trang cá nhân" : "Tham gia miễn phí"}
                  <ArrowUpRight size={16} />
                </span>
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-border text-foreground font-medium hover:bg-glass transition-all"
              >
                Liên hệ tư vấn
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────────────────────────
   Footer
   ─────────────────────────────────────────────── */
function FooterSection() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="border-t border-border py-12 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <p className="text-sm font-semibold mb-3">NOOI</p>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">
              Kết nối chuyển mình — thân khỏe, tâm minh.
              Hệ sinh thái giáo dục trải nghiệm, chuyển hóa thân tâm
              và healing-tourism, nơi AI và chuyên gia đồng hành cùng bạn.
            </p>
          </div>

          {/* Phân hệ — cùng một danh sách với menu đầu trang (nguồn: @/lib/phan-he) */}
          <div>
            <p className="text-sm font-semibold mb-3">Phân hệ</p>
            <ul className="space-y-2">
              {PHAN_HE.map((p) => (
                <li key={p.ma}>
                  <Link href={p.href} className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                    {p.ten}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Về NOOI */}
          <div>
            <p className="text-sm font-semibold mb-3">Về NOOI</p>
            <ul className="space-y-2">
              {[
                { label: 'Tính năng', href: '/#features' },
                { label: 'Công nghệ', href: '/#tech' },
                { label: 'Giới thiệu', href: '/#about' },
                { label: 'Trợ giúp', href: '/#contact' },
                { label: 'Liên hệ', href: '/#contact' },
              ].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Pháp lý */}
          <div>
            <p className="text-sm font-semibold mb-3">Pháp lý</p>
            <ul className="space-y-2">
              {['Bảo mật', 'Điều khoản', 'Cookie', 'GDPR'].map((l) => (
                <li key={l}>
                  <Link href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Liên hệ — địa chỉ chính thức: hi@nooi.net */}
          <div>
            <p className="text-sm font-semibold mb-3">Liên hệ</p>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="mailto:hi@nooi.net" className="text-muted-foreground hover:text-foreground transition-colors">
                  hi@nooi.net
                </a>
                <span className="block text-[11px] text-muted-foreground/70">Liên hệ chung · hợp tác</span>
              </li>
              <li>
                <a href="mailto:hotro@nooi.net" className="text-muted-foreground hover:text-foreground transition-colors">
                  hotro@nooi.net
                </a>
                <span className="block text-[11px] text-muted-foreground/70">Hỗ trợ khách hàng</span>
              </li>
              <li>
                <a href="mailto:support@nooi.net" className="text-muted-foreground hover:text-foreground transition-colors">
                  support@nooi.net
                </a>
                <span className="block text-[11px] text-muted-foreground/70">Hỗ trợ kỹ thuật</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {year} NOOI — Kết nối chuyển mình, thân khỏe — tâm minh.
          </p>
          <div className="flex items-center gap-4">
            {['YouTube', 'TikTok', 'Facebook'].map((s) => (
              <Link
                key={s}
                href="#"
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                {s}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ───────────────────────────────────────────────
   Page assembly
   ─────────────────────────────────────────────── */
function LandingPageInner({ loggedIn }: { loggedIn: boolean }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <HeroSection loggedIn={loggedIn} />
      {/* Sáu phân hệ phải hiện NGAY dưới hero — khách mới thấy năng lực của NOOI trong
          đúng một màn hình, không phải cuộn hết trang giới thiệu. */}
      <SauCuaVao />
      <FeaturesSection />
      <DaiTrietLy />
      <HowSection />
      <DoiNgu />
      <CTASection loggedIn={loggedIn} />
      <FooterSection />
    </div>
  );
}

export default function LandingPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function checkAuth() {
      try {
        // Dùng API server-side để check session (đọc cookie chính xác)
        const res = await fetch("/api/auth/check", { cache: "no-store" });
        const data = await res.json();
        if (!cancelled) {
          setLoggedIn(data.loggedIn);
          setChecked(true);
        }
      } catch {
        // Fallback: check client-side
        try {
          const supabase = createClient();
          const { data } = await supabase.auth.getSession();
          if (!cancelled) {
            setLoggedIn(!!data.session);
            setChecked(true);
          }
        } catch {
          if (!cancelled) setChecked(true);
        }
      }
    }

    checkAuth();

    // Listen for auth changes
    const supabase = createClient();
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      if (!cancelled) setLoggedIn(!!session);
    });

    // Check lại khi focus tab
    const onFocus = () => {
      fetch("/api/auth/check", { cache: "no-store" })
        .then(r => r.json())
        .then(d => { if (!cancelled) setLoggedIn(d.loggedIn); })
        .catch(() => {});
    };
    window.addEventListener("focus", onFocus);

    return () => {
      cancelled = true;
      subscription.unsubscribe();
      window.removeEventListener("focus", onFocus);
    };
  }, []);

  return <LandingPageInner loggedIn={loggedIn} />;
}
