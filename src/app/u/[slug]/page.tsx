import { createClient } from "@supabase/supabase-js";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PublicProfileClient } from "./PublicProfileClient";
import { ShareButton } from "./ShareButton";
import { getBrandUrl } from "@/lib/brand";

interface Props {
  params: Promise<{ slug: string }>;
}

async function getPublicProfile(slug: string) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const { data } = await supabase
    .rpc("get_public_profile", { slug })
    .maybeSingle();

  return data as {
    user_id: string;
    full_name: string;
    public_slug: string;
    public_bio: string;
    public_headline: string;
    public_avatar_url: string;
    public_website: string;
    public_social_links: Record<string, string>;
    public_skills: string[];
    public_is_visible: boolean;
    ref_code: string;
    created_at: string;
    capability: {
      headline: string | null;
      summary: string | null;
      primary_field: string | null;
      years_experience: number | null;
      languages: string[] | null;
      status: string;
      verified_at: string | null;
      educations: { id: string; school: string; degree: string | null; field_of_study: string | null; start_year: number | null; end_year: number | null; description: string | null; is_verified: boolean }[];
      experiences: { id: string; organization: string; role: string; start_year: number | null; end_year: number | null; is_current: boolean; description: string | null; is_verified: boolean }[];
      credentials: { id: string; title: string; issuer: string; issued_year: number | null; credential_ref: string | null; credential_url: string | null; is_verified: boolean }[];
      relations: { id: string; related_name: string; relationship: string; note: string | null; is_verified: boolean }[];
    } | null;
    destiny: {
      than_so: { enabled: boolean; life_path?: string | null; life_path_name?: string | null };
      tu_vi: { enabled: boolean; ban_menh?: string | null; hanh?: string | null; than_chu?: string | null };
      chiem_tinh: { enabled: boolean; sun?: string | null; moon?: string | null; rising?: string | null };
    } | null;
  } | null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const profile = await getPublicProfile(slug);

  if (!profile) {
    return { title: "Không tìm thấy — NOOI" };
  }

  const title = `${profile.full_name} — Hồ sơ NOOI`;
  const metaHeadline = profile.capability?.headline?.trim() || profile.public_headline;
  const description = metaHeadline
    ? `${profile.full_name} — ${metaHeadline}`
    : `Hồ sơ thành viên NOOI: ${profile.full_name}`;

  const ogImageUrl = `https://nooi.net/api/og/profile/${profile.public_slug}`;

  return {
    title,
    description,
    openGraph: {
      title: `${profile.full_name} — NOOI Profile`,
      description,
      type: "profile",
      locale: "vi_VN",
      siteName: "NOOI",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${profile.full_name} — NOOI Profile`,
        },
      ],
      username: profile.public_slug,
    },
    twitter: {
      card: "summary_large_image",
      title: `${profile.full_name} — NOOI Profile`,
      description,
      images: [ogImageUrl],
    },
    robots: { index: true, follow: true },
    alternates: {
      canonical: `https://nooi.net/u/${profile.public_slug}`,
    },
    other: {
      "fb:app_id": "", // Optional: Facebook App ID for better analytics
    },
  };
}

export default async function PublicProfilePage({ params }: Props) {
  const { slug } = await params;
  const profile = await getPublicProfile(slug);
  const logoUrl = await getBrandUrl("logo-horizontal", "/brand/nooi-horizontal.png");

  if (!profile) notFound();

  // Format created date
  const joined = new Date(profile.created_at).toLocaleDateString("vi-VN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Initials for avatar fallback
  const initials = profile.full_name
    .split(" ")
    .map((n: string) => n.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();

  // Hợp nhất: ưu tiên Hồ sơ Năng lực, fallback trường công khai cũ
  const cap = profile.capability;
  const headline = cap?.headline?.trim() || profile.public_headline;
  const bio = cap?.summary?.trim() || profile.public_bio;
  const verifiedCount = cap
    ? [...cap.educations, ...cap.experiences, ...cap.credentials].filter((x) => x.is_verified).length
    : 0;
  const safeUrl = (u: string | null | undefined) =>
    u && /^https?:\/\//i.test(u) ? u : null;

  const destiny = profile.destiny;
  const destinyCards = destiny
    ? [
        destiny.than_so.enabled
          ? {
              title: "Thần số học",
              value: destiny.than_so.life_path ? `Đường đời số ${destiny.than_so.life_path}` : "Đã chia sẻ",
              sub: destiny.than_so.life_path_name || "",
            }
          : null,
        destiny.tu_vi.enabled
          ? {
              title: "Tử vi",
              value: [destiny.tu_vi.ban_menh, destiny.tu_vi.hanh ? `hành ${destiny.tu_vi.hanh}` : null]
                .filter(Boolean)
                .join(" · ") || "Đã chia sẻ",
              sub: destiny.tu_vi.than_chu ? `Thân chủ: ${destiny.tu_vi.than_chu}` : "",
            }
          : null,
        destiny.chiem_tinh.enabled
          ? {
              title: "Chiêm tinh",
              value: [
                destiny.chiem_tinh.sun ? `Mặt trời ${destiny.chiem_tinh.sun}` : null,
                destiny.chiem_tinh.moon ? `Mặt trăng ${destiny.chiem_tinh.moon}` : null,
              ]
                .filter(Boolean)
                .join(" · ") || "Đã chia sẻ",
              sub: destiny.chiem_tinh.rising ? `Cung mọc: ${destiny.chiem_tinh.rising}` : "",
            }
          : null,
      ].filter((x): x is { title: string; value: string; sub: string } => x !== null)
    : [];

  // Social links
  const socialLinks = (profile.public_social_links || {}) as Record<string, string>;
  const socialIcons: Record<string, { label: string; icon: string }> = {
    facebook: { label: "Facebook", icon: "📘" },
    tiktok: { label: "TikTok", icon: "🎵" },
    youtube: { label: "YouTube", icon: "▶️" },
    instagram: { label: "Instagram", icon: "📸" },
    linkedin: { label: "LinkedIn", icon: "🔗" },
    x: { label: "X (Twitter)", icon: "🐦" },
    telegram: { label: "Telegram", icon: "✈️" },
    zalo: { label: "Zalo", icon: "💬" },
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Floating Share Button */}
      <ShareButton refCode={profile.ref_code} fullName={profile.full_name} />

      {/* Top Logo */}
      <div className="relative z-10 flex justify-center pt-6 pb-2">
        <Link href="/" className="inline-flex items-center no-underline opacity-90 hover:opacity-100 transition-opacity">
          <Image
            src={logoUrl}
            alt="NOOI"
            width={163}
            height={75}
            className="h-8 w-auto"
            priority
          />
        </Link>
      </div>

      <div className="relative overflow-x-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-accent/5 to-background pointer-events-none" />
        <div className="absolute top-1/3 -right-32 w-96 h-96 bg-primary/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-1/3 -left-32 w-96 h-96 bg-accent/5 rounded-full blur-[150px] pointer-events-none" />

        <div className="page-shell page-shell-wide px-4 sm:px-6 py-12 md:py-20">
          {/* ─── Hero Section ─── */}
          <div className="text-center mb-12">
            {/* Avatar */}
            <div className="mb-6">
              {profile.public_avatar_url ? (
                <img
                  src={profile.public_avatar_url}
                  alt={profile.full_name}
                  className="size-28 md:size-36 rounded-full mx-auto object-cover border-4 border-primary/20 shadow-xl shadow-primary/10"
                />
              ) : (
                <div className="size-28 md:size-36 rounded-full mx-auto bg-gradient-to-br from-primary/30 to-accent/30 border-4 border-primary/20 flex items-center justify-center shadow-xl shadow-primary/10">
                  <span className="text-4xl md:text-5xl font-bold text-primary/70">
                    {initials}
                  </span>
                </div>
              )}
            </div>

            {/* Name & Headline */}
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-3">
              {profile.full_name}
            </h1>
            {headline && (
              <p className="text-lg md:text-xl text-primary font-medium mb-4">
                {headline}
              </p>
            )}
            <p className="text-sm text-muted-foreground">
              Thành viên NOOI từ {joined}
              {verifiedCount > 0 && (
                <span className="ml-2 inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-xs text-emerald-300">
                  ✓ Đã xác minh {verifiedCount} mục
                </span>
              )}
            </p>
          </div>

          {/* ─── Bio Section ─── */}
          {bio && (
            <div className="max-w-2xl mx-auto mb-12">
              <div className="rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm p-6 md:p-8">
                <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                  Giới thiệu
                </h2>
                <p className="text-base leading-relaxed whitespace-pre-line">
                  {bio}
                </p>
              </div>
            </div>
          )}

          {/* ─── Skills Section ─── */}
          {profile.public_skills && profile.public_skills.length > 0 && (
            <div className="max-w-2xl mx-auto mb-12">
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4 text-center">
                Chuyên môn
              </h2>
              <div className="flex flex-wrap justify-center gap-2">
                {profile.public_skills.map((skill: string) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-full text-sm bg-primary/10 text-primary border border-primary/20 font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* ─── Hồ sơ Năng lực (hợp nhất, chỉ mục được chọn công khai) ─── */}
          {cap &&
            (cap.experiences.length > 0 ||
              cap.educations.length > 0 ||
              cap.credentials.length > 0 ||
              cap.relations.length > 0 ||
              cap.primary_field ||
              cap.years_experience) && (
              <div className="max-w-2xl mx-auto mb-12">
                <div className="rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm p-6 md:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                      Hồ sơ Năng lực
                    </h2>
                    {verifiedCount > 0 && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 text-xs text-emerald-300">
                        ✓ {verifiedCount} mục đã xác minh
                      </span>
                    )}
                  </div>

                  {(cap.primary_field || cap.years_experience) && (
                    <p className="text-sm text-muted-foreground mb-5">
                      {[
                        cap.primary_field,
                        cap.years_experience ? `${cap.years_experience} năm kinh nghiệm` : null,
                        cap.status === "verified" ? "Hồ sơ đã được NOOI xác minh" : null,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  )}

                  {cap.experiences.length > 0 && (
                    <div className="mb-6">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                        Kinh nghiệm &amp; nghề nghiệp
                      </h3>
                      <ul className="space-y-3">
                        {cap.experiences.map((x) => (
                          <li key={x.id} className="text-sm">
                            <span className="font-medium">{x.role}</span>
                            <span className="text-muted-foreground"> · {x.organization}</span>
                            {(x.is_current || x.start_year || x.end_year) && (
                              <span className="text-muted-foreground">
                                {" · "}
                                {x.is_current
                                  ? `Từ ${x.start_year ?? "?"} – nay`
                                  : [x.start_year, x.end_year].filter(Boolean).join(" – ")}
                              </span>
                            )}
                            {x.is_verified && (
                              <span className="ml-2 text-xs text-emerald-300">✓ Đã xác minh</span>
                            )}
                            {x.description && (
                              <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{x.description}</p>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {cap.educations.length > 0 && (
                    <div className="mb-6">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                        Học vấn
                      </h3>
                      <ul className="space-y-3">
                        {cap.educations.map((e) => (
                          <li key={e.id} className="text-sm">
                            <span className="font-medium">{e.school}</span>
                            {[e.degree, e.field_of_study].filter(Boolean).length > 0 && (
                              <span className="text-muted-foreground">
                                {" · "}
                                {[e.degree, e.field_of_study].filter(Boolean).join(" · ")}
                              </span>
                            )}
                            {(e.start_year || e.end_year) && (
                              <span className="text-muted-foreground">
                                {" · "}
                                {[e.start_year, e.end_year].filter(Boolean).join(" – ")}
                              </span>
                            )}
                            {e.is_verified && (
                              <span className="ml-2 text-xs text-emerald-300">✓ Đã xác minh</span>
                            )}
                            {e.description && (
                              <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{e.description}</p>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {cap.credentials.length > 0 && (
                    <div className="mb-6">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                        Bằng cấp &amp; chứng chỉ
                      </h3>
                      <ul className="space-y-3">
                        {cap.credentials.map((c) => (
                          <li key={c.id} className="text-sm">
                            <span className="font-medium">{c.title}</span>
                            <span className="text-muted-foreground"> · {c.issuer}</span>
                            {c.issued_year && (
                              <span className="text-muted-foreground"> · {c.issued_year}</span>
                            )}
                            {c.is_verified && (
                              <span className="ml-2 text-xs text-emerald-300">✓ Đã xác minh</span>
                            )}
                            <span className="text-muted-foreground">
                              {safeUrl(c.credential_url) && (
                                <>
                                  {" · "}
                                  <a
                                    href={safeUrl(c.credential_url)!}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-primary hover:underline"
                                  >
                                    Xem chứng chỉ
                                  </a>
                                </>
                              )}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {cap.relations.length > 0 && (
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                        Quan hệ &amp; mạng lưới
                      </h3>
                      <ul className="space-y-2">
                        {cap.relations.map((r) => (
                          <li key={r.id} className="text-sm">
                            <span className="font-medium">{r.related_name}</span>
                            <span className="text-muted-foreground"> · {r.relationship}</span>
                            {r.is_verified && (
                              <span className="ml-2 text-xs text-emerald-300">✓ Đã xác minh</span>
                            )}
                            {r.note && (
                              <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{r.note}</p>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}

          {/* ─── Tiền định (chỉ hiện mục người dùng đã bật chia sẻ) ─── */}
          {destinyCards.length > 0 && (
            <div className="max-w-2xl mx-auto mb-12">
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4 text-center">
                Tiền định
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {destinyCards.map((d) => (
                  <div
                    key={d.title}
                    className="rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm p-4 text-center"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                      {d.title}
                    </p>
                    <p className="text-base font-semibold">{d.value}</p>
                    {d.sub && <p className="text-xs text-muted-foreground mt-1">{d.sub}</p>}
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground text-center mt-3">
                Thông tin tham khảo/giải trí, không phải khoa học.
              </p>
            </div>
          )}

          {/* ─── Social Links ─── */}
          {Object.keys(socialLinks).length > 0 && (
            <div className="max-w-2xl mx-auto mb-12">
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4 text-center">
                Kết nối
              </h2>
              <div className="flex flex-wrap justify-center gap-3">
                {Object.entries(socialLinks).map(([key, url]) => {
                  if (!url || typeof url !== "string") return null;
                  const info = socialIcons[key.toLowerCase()] || {
                    label: key,
                    icon: "🌐",
                  };
                  return (
                    <a
                      key={key}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-card/60 border border-border/50 hover:border-primary/30 hover:bg-primary/5 transition-all text-sm"
                    >
                      <span>{info.icon}</span>
                      <span>{info.label}</span>
                    </a>
                  );
                })}
                {profile.public_website && (
                  <a
                    href={
                      profile.public_website.startsWith("http")
                        ? profile.public_website
                        : `https://${profile.public_website}`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-card/60 border border-border/50 hover:border-primary/30 hover:bg-primary/5 transition-all text-sm"
                  >
                    <span>🌐</span>
                    <span>Website</span>
                  </a>
                )}
              </div>
            </div>
          )}

          {/* ─── CTA Section ─── */}
          <div className="max-w-xl mx-auto">
            <div className="rounded-2xl border border-border bg-card/50 backdrop-blur-sm p-8 text-center">
              <h2 className="text-xl font-bold mb-2">
                Đồng hành cùng {profile.full_name}
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                Tham gia NOOI và bắt đầu hành trình chuyển hóa thân tâm của riêng bạn.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={`/signup?ref=${profile.ref_code}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:brightness-110 transition-all text-sm shadow-lg shadow-primary/20"
                >
                  Tham gia NOOI
                </a>
                <PublicProfileClient refCode={profile.ref_code} fullName={profile.full_name} />
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                Mã giới thiệu: <code className="font-mono text-primary bg-primary/10 px-2 py-0.5 rounded">{profile.ref_code}</code>
                {" · "}Dùng để nhập khi đăng ký
              </p>
            </div>
          </div>
        </div>

        {/* ─── Footer Copyright ─── */}
        <footer className="relative z-10 mt-16 py-8 border-t border-border/30">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} NOOI Center — Kết nối chuyển mình.
            </p>
            <p className="text-[11px] text-muted-foreground/70 mt-1">
              Thân khỏe · Tâm minh · Hệ sinh thái giáo dục trải nghiệm & healing tourism
            </p>
            <p className="text-[11px] mt-2">
              <a href="mailto:hi@nooi.net" className="text-muted-foreground/70 hover:text-foreground transition-colors">
                hi@nooi.net
              </a>
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}