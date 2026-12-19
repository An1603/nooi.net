"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Copy, IdCard, Save, Sparkles } from "lucide-react";
import { PublicProfileSettings } from "@/components/profile/PublicProfileSettings";

type DestinyPrivacy = { than_so: boolean; tu_vi: boolean; chiem_tinh: boolean };
export type PublicProfileProp = {
  full_name: string;
  public_slug: string | null;
  public_bio: string | null;
  public_headline: string | null;
  public_avatar_url: string | null;
  public_website: string | null;
  public_social_links: Record<string, string> | null;
  public_skills: string[] | null;
  public_is_visible: boolean | null;
  ref_code: string | null;
} | null;
type IdentityData = {
  nooi_id: string | null;
  full_name: string | null;
  account_email: string | null;
  contact_email: string | null;
  contact_phone: string | null;
  contact_address: string | null;
  destiny_privacy: DestinyPrivacy;
};

const INPUT =
  "w-full rounded-lg bg-background/60 border border-border px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60";
const LABEL = "block text-xs text-muted-foreground mb-1";

const DESTINY_LABELS: { key: keyof DestinyPrivacy; label: string; note: string }[] = [
  { key: "than_so", label: "Thần số học", note: "Báo cáo thần số học theo ngày sinh và họ tên." },
  { key: "tu_vi", label: "Tử vi", note: "Báo cáo tử vi theo giờ, ngày, tháng, năm sinh." },
  { key: "chiem_tinh", label: "Chiêm tinh", note: "Báo cáo chiêm tinh theo thời điểm và nơi sinh." },
];

export default function IdentityClient({
  userId,
  publicProfile,
}: {
  userId: string;
  publicProfile: PublicProfileProp;
}) {
  const [data, setData] = useState<IdentityData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({
    contact_email: "",
    contact_phone: "",
    contact_address: "",
    destiny_privacy: { than_so: false, tu_vi: false, chiem_tinh: false } as DestinyPrivacy,
  });

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/ho-so/dinh-danh", { cache: "no-store" });
      const d = (await res.json()) as IdentityData & { error?: string };
      if (!res.ok) throw new Error(d.error || "Không tải được hồ sơ");
      setData(d);
      setForm({
        contact_email: d.contact_email ?? "",
        contact_phone: d.contact_phone ?? "",
        contact_address: d.contact_address ?? "",
        destiny_privacy: {
          than_so: d.destiny_privacy?.than_so === true,
          tu_vi: d.destiny_privacy?.tu_vi === true,
          chiem_tinh: d.destiny_privacy?.chiem_tinh === true,
        },
      });
      setError("");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function copyId() {
    if (!data?.nooi_id) return;
    try {
      await navigator.clipboard.writeText(data.nooi_id);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setError("Trình duyệt không cho phép sao chép tự động.");
    }
  }

  async function save() {
    setSaving(true);
    setMessage("");
    setError("");
    try {
      const res = await fetch("/api/ho-so/dinh-danh", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error || "Lưu thất bại");
      setMessage("Đã lưu Hồ sơ Định danh.");
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-10">
      <Link
        href="/app"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="size-4" />
        Về bảng điều khiển
      </Link>

      <header className="flex items-start gap-4">
        <div
          className="shrink-0 rounded-2xl p-3"
          style={{ background: "rgba(232,160,15,0.12)", border: "1px solid rgba(232,160,15,0.3)" }}
        >
          <IdCard className="size-8" style={{ color: "#E8A00F" }} />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Hồ sơ NOOI</p>
          <h1 className="text-3xl font-bold text-foreground mt-1">Hồ sơ Định danh</h1>
          <p className="text-muted-foreground mt-1">
            Một NOOI ID dùng chung cho nooi.net, well.nooi.net và toàn hệ sinh thái. Thông tin liên hệ và quyền
            riêng tư Tiền định do bạn tự quản lý.
          </p>
        </div>
      </header>

      {error && (
        <div
          className="rounded-xl p-4 text-sm"
          style={{ background: "rgba(220,60,60,0.12)", border: "1px solid rgba(220,60,60,0.35)" }}
        >
          {error}
        </div>
      )}
      {message && (
        <div
          className="rounded-xl p-4 text-sm"
          style={{ background: "rgba(60,180,110,0.12)", border: "1px solid rgba(60,180,110,0.35)" }}
        >
          {message}
        </div>
      )}

      {loading ? (
        <p className="text-sm text-muted-foreground">Đang tải…</p>
      ) : (
        <>
          <section
            className="rounded-2xl p-5"
            style={{ background: "#22163a", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <p className="text-xs text-muted-foreground mb-2">NOOI ID của bạn</p>
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-2xl font-bold tracking-wider" style={{ color: "#E8A00F" }}>
                {data?.nooi_id ?? "—"}
              </span>
              <button
                type="button"
                onClick={() => void copyId()}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs"
                style={{ background: "rgba(232,160,15,0.14)", color: "#F1C36A", border: "1px solid rgba(232,160,15,0.35)" }}
              >
                {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                {copied ? "Đã chép" : "Sao chép"}
              </button>
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              Dùng mã này khi liên hệ NOOI, tham gia chương trình Well hoặc cần hỗ trợ. Mã không chứa dữ liệu cá
              nhân và không thể tự đổi.
            </p>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-xs text-muted-foreground">Họ tên trên hồ sơ</p>
                <p className="text-foreground mt-0.5">{data?.full_name || "—"}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Email đăng nhập</p>
                <p className="text-foreground mt-0.5 break-all">{data?.account_email || "—"}</p>
              </div>
            </div>
          </section>

          <PublicProfileSettings userId={userId} profile={publicProfile} />

          <section
            className="rounded-2xl p-5 space-y-4"
            style={{ background: "#22163a", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <h2 className="font-semibold text-foreground">Thông tin liên hệ</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LABEL}>Email liên hệ</label>
                <input
                  type="email"
                  className={INPUT}
                  value={form.contact_email}
                  onChange={(e) => setForm({ ...form, contact_email: e.target.value })}
                  placeholder="VD: ban@email.com"
                />
              </div>
              <div>
                <label className={LABEL}>Số điện thoại</label>
                <input
                  className={INPUT}
                  value={form.contact_phone}
                  onChange={(e) => setForm({ ...form, contact_phone: e.target.value })}
                  placeholder="VD: 09xxxxxxxx"
                />
              </div>
              <div className="sm:col-span-2">
                <label className={LABEL}>Địa chỉ liên hệ</label>
                <input
                  className={INPUT}
                  value={form.contact_address}
                  onChange={(e) => setForm({ ...form, contact_address: e.target.value })}
                  placeholder="Tỉnh/thành phố hoặc địa chỉ đầy đủ nếu bạn muốn"
                />
              </div>
            </div>
          </section>

          <section
            className="rounded-2xl p-5 space-y-4"
            style={{ background: "#22163a", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <div className="flex items-center gap-2">
              <Sparkles className="size-5" style={{ color: "#C9A6F0" }} />
              <h2 className="font-semibold text-foreground">Quyền riêng tư Hồ sơ Tiền định</h2>
            </div>
            <p className="text-sm text-muted-foreground">
              Các báo cáo Tiền định (Thần số học, Tử vi, Chiêm tinh) mặc định là <strong>riêng tư</strong> — chỉ bạn
              xem. Nếu bạn bật một mục, mục đó mới được phép hiển thị trong hồ sơ công khai của bạn và luôn đi kèm
              ghi chú “tham khảo/giải trí, không phải khoa học”.
            </p>
            <div className="space-y-2">
              {DESTINY_LABELS.map((item) => (
                <label
                  key={item.key}
                  className="flex items-start gap-3 rounded-xl px-3 py-3 cursor-pointer"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <input
                    type="checkbox"
                    className="mt-1"
                    checked={form.destiny_privacy[item.key]}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        destiny_privacy: { ...form.destiny_privacy, [item.key]: e.target.checked },
                      })
                    }
                  />
                  <span>
                    <span className="block text-sm text-foreground">Cho phép hiển thị công khai: {item.label}</span>
                    <span className="block text-xs text-muted-foreground mt-0.5">{item.note}</span>
                  </span>
                </label>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              Dữ liệu sức khỏe không nằm trong hồ sơ công khai và được quản lý riêng tại NOOI WELL.
            </p>
          </section>

          <button
            type="button"
            onClick={() => void save()}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium disabled:opacity-60"
            style={{ background: "#E8A00F", color: "#1a1026" }}
          >
            <Save className="size-4" /> {saving ? "Đang lưu…" : "Lưu Hồ sơ Định danh"}
          </button>
        </>
      )}
    </div>
  );
}
