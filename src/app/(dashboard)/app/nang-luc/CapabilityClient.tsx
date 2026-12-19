"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Briefcase, CheckCircle2, Clock, Eye, EyeOff, Plus, Save, Trash2 } from "lucide-react";

type Row = Record<string, unknown> & { id: string; is_verified?: boolean };
type CapabilityProfile = {
  headline?: string | null;
  primary_field?: string | null;
  years_experience?: number | null;
  summary?: string | null;
  languages?: string[];
  status?: string;
};
type CapabilityData = {
  profile: CapabilityProfile | null;
  educations: Row[];
  experiences: Row[];
  credentials: Row[];
  relations: Row[];
};

type Field = { name: string; label: string; placeholder?: string; type?: "text" | "number" | "checkbox"; textarea?: boolean };
type SectionKey = "educations" | "experiences" | "credentials" | "relations";
type SectionCfg = {
  key: SectionKey;
  section: string;
  title: string;
  fields: Field[];
  titleOf: (r: Row) => string;
  subOf: (r: Row) => string;
};

const SECTIONS: SectionCfg[] = [
  {
    key: "educations",
    section: "education",
    title: "Học vấn",
    fields: [
      { name: "school", label: "Trường / nơi học", placeholder: "VD: Đại học Bách khoa Hà Nội" },
      { name: "degree", label: "Bằng cấp", placeholder: "VD: Cử nhân, Thạc sĩ" },
      { name: "field_of_study", label: "Ngành học", placeholder: "VD: Khoa học máy tính" },
      { name: "start_year", label: "Từ năm", type: "number", placeholder: "2010" },
      { name: "end_year", label: "Đến năm", type: "number", placeholder: "2014" },
      { name: "description", label: "Ghi chú", textarea: true },
    ],
    titleOf: (r) => [r.school, r.degree, r.field_of_study].filter(Boolean).map(String).join(" · ") || "Học vấn",
    subOf: (r) => [r.start_year, r.end_year].filter(Boolean).map(String).join(" – "),
  },
  {
    key: "experiences",
    section: "experience",
    title: "Kinh nghiệm & nghề nghiệp",
    fields: [
      { name: "organization", label: "Tổ chức / công ty", placeholder: "VD: NOOI" },
      { name: "role", label: "Vai trò", placeholder: "VD: Giám đốc nội dung" },
      { name: "start_year", label: "Từ năm", type: "number" },
      { name: "end_year", label: "Đến năm", type: "number" },
      { name: "is_current", label: "Đang làm tại đây", type: "checkbox" },
      { name: "description", label: "Mô tả công việc", textarea: true },
    ],
    titleOf: (r) => [r.role, r.organization].filter(Boolean).map(String).join(" · ") || "Kinh nghiệm",
    subOf: (r) =>
      r.is_current ? `Từ ${String(r.start_year ?? "?")} – nay` : [r.start_year, r.end_year].filter(Boolean).map(String).join(" – "),
  },
  {
    key: "credentials",
    section: "credential",
    title: "Bằng cấp & chứng chỉ",
    fields: [
      { name: "title", label: "Tên chứng chỉ", placeholder: "VD: Chứng chỉ hành nghề tâm lý" },
      { name: "issuer", label: "Nơi cấp", placeholder: "VD: Bộ Y tế" },
      { name: "issued_year", label: "Năm cấp", type: "number" },
      { name: "credential_ref", label: "Số hiệu", placeholder: "Mã chứng chỉ (nếu có)" },
      { name: "credential_url", label: "Đường dẫn xác minh", placeholder: "https://..." },
      { name: "note", label: "Ghi chú", textarea: true },
    ],
    titleOf: (r) => [r.title, r.issuer].filter(Boolean).map(String).join(" · ") || "Chứng chỉ",
    subOf: (r) => (r.issued_year ? `Năm cấp ${String(r.issued_year)}` : ""),
  },
  {
    key: "relations",
    section: "relation",
    title: "Quan hệ & mạng lưới",
    fields: [
      { name: "related_name", label: "Tên người / tổ chức", placeholder: "VD: Thầy Nguyễn Văn A" },
      { name: "relationship", label: "Mối quan hệ", placeholder: "VD: Cố vấn, đồng nghiệp, đối tác" },
      { name: "note", label: "Ghi chú", textarea: true },
    ],
    titleOf: (r) => [r.related_name, r.relationship].filter(Boolean).map(String).join(" · ") || "Quan hệ",
    subOf: (r) => (r.note ? String(r.note).slice(0, 120) : ""),
  },
];

const INPUT =
  "w-full rounded-lg bg-background/60 border border-border px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60";
const LABEL = "block text-xs text-muted-foreground mb-1";

function emptyForms(): Record<string, Record<string, string>> {
  const out: Record<string, Record<string, string>> = {};
  for (const s of SECTIONS) {
    out[s.section] = { ...Object.fromEntries(s.fields.map((f) => [f.name, ""])), is_public: "true" };
  }
  return out;
}

export default function CapabilityClient() {
  const [data, setData] = useState<CapabilityData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [forms, setForms] = useState<Record<string, Record<string, string>>>(() => emptyForms());
  const [profileForm, setProfileForm] = useState({
    headline: "",
    primary_field: "",
    years_experience: "",
    summary: "",
    languages: "",
  });

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/ho-so/nang-luc", { cache: "no-store" });
      if (!res.ok) throw new Error((await res.json()).error || "Không tải được hồ sơ");
      const d = (await res.json()) as CapabilityData;
      setData(d);
      const p = d.profile;
      setProfileForm({
        headline: p?.headline ?? "",
        primary_field: p?.primary_field ?? "",
        years_experience: p?.years_experience != null ? String(p.years_experience) : "",
        summary: p?.summary ?? "",
        languages: (p?.languages ?? []).join(", "),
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

  async function saveProfile() {
    setSaving(true);
    setMessage("");
    setError("");
    try {
      const res = await fetch("/api/ho-so/nang-luc", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          headline: profileForm.headline,
          primary_field: profileForm.primary_field,
          years_experience: profileForm.years_experience === "" ? null : Number(profileForm.years_experience),
          summary: profileForm.summary,
          languages: profileForm.languages.split(",").map((x) => x.trim()).filter(Boolean),
        }),
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error || "Lưu thất bại");
      setMessage("Đã lưu thông tin chung.");
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function addItem(cfg: SectionCfg) {
    setSaving(true);
    setMessage("");
    setError("");
    try {
      const payload: Record<string, unknown> = { ...forms[cfg.section] };
      payload.is_public = payload.is_public === "true";
      if (payload.is_current === "true") payload.is_current = "true";
      const res = await fetch("/api/ho-so/nang-luc", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "add", section: cfg.section, ...payload }),
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error || "Thêm thất bại");
      setForms((prev) => ({ ...prev, [cfg.section]: { ...Object.fromEntries(cfg.fields.map((f) => [f.name, ""])), is_public: "true" } }));
      setMessage("Đã thêm mục mới.");
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function togglePublic(cfg: SectionCfg, id: string, next: boolean) {
    setSaving(true);
    setMessage("");
    setError("");
    try {
      const res = await fetch("/api/ho-so/nang-luc", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "toggle_public", section: cfg.section, id, is_public: next }),
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error || "Không đổi được trạng thái công khai");
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function deleteItem(cfg: SectionCfg, id: string) {
    if (!confirm("Xoá mục này khỏi Hồ sơ Năng lực?")) return;
    setSaving(true);
    setMessage("");
    setError("");
    try {
      const res = await fetch("/api/ho-so/nang-luc", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "delete", section: cfg.section, id }),
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error || "Xoá thất bại");
      setMessage("Đã xoá mục.");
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
          <Briefcase className="size-8" style={{ color: "#E8A00F" }} />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Hồ sơ NOOI</p>
          <h1 className="text-3xl font-bold text-foreground mt-1">Hồ sơ Năng lực</h1>
          <p className="text-muted-foreground mt-1">
            Tự khai học vấn, kinh nghiệm, chứng chỉ và quan hệ. Mục được NOOI xác minh sẽ ghi nhận điểm uy tín
            (tối đa 40 điểm).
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
          <section className="rounded-2xl p-5 space-y-4" style={{ background: "#22163a", border: "1px solid rgba(255,255,255,0.08)" }}>
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-semibold text-foreground">Thông tin chung</h2>
              {data?.profile?.status === "verified" && (
                <span className="inline-flex items-center gap-1 text-xs" style={{ color: "#7BD8A0" }}>
                  <CheckCircle2 className="size-4" /> Đã xác minh
                </span>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LABEL}>Tiêu đề chuyên môn</label>
                <input
                  className={INPUT}
                  value={profileForm.headline}
                  onChange={(e) => setProfileForm({ ...profileForm, headline: e.target.value })}
                  placeholder="VD: Chuyên gia trị liệu hơi thở & thiền chánh niệm"
                />
              </div>
              <div>
                <label className={LABEL}>Lĩnh vực chính</label>
                <input
                  className={INPUT}
                  value={profileForm.primary_field}
                  onChange={(e) => setProfileForm({ ...profileForm, primary_field: e.target.value })}
                  placeholder="VD: Sức khỏe tinh thần"
                />
              </div>
              <div>
                <label className={LABEL}>Số năm kinh nghiệm</label>
                <input
                  type="number"
                  min={0}
                  max={80}
                  className={INPUT}
                  value={profileForm.years_experience}
                  onChange={(e) => setProfileForm({ ...profileForm, years_experience: e.target.value })}
                  placeholder="VD: 8"
                />
              </div>
              <div>
                <label className={LABEL}>Ngôn ngữ (cách nhau bằng dấu phẩy)</label>
                <input
                  className={INPUT}
                  value={profileForm.languages}
                  onChange={(e) => setProfileForm({ ...profileForm, languages: e.target.value })}
                  placeholder="Tiếng Việt, English"
                />
              </div>
            </div>
            <div>
              <label className={LABEL}>Giới thiệu năng lực</label>
              <textarea
                rows={3}
                className={INPUT}
                value={profileForm.summary}
                onChange={(e) => setProfileForm({ ...profileForm, summary: e.target.value })}
                placeholder="Mô tả ngắn về chuyên môn, thế mạnh và giá trị bạn mang lại."
              />
            </div>
            <button
              type="button"
              onClick={() => void saveProfile()}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium disabled:opacity-60"
              style={{ background: "#E8A00F", color: "#1a1026" }}
            >
              <Save className="size-4" /> Lưu thông tin chung
            </button>
          </section>

          {SECTIONS.map((cfg) => {
            const rows = data?.[cfg.key] ?? [];
            return (
              <section
                key={cfg.section}
                className="rounded-2xl p-5 space-y-4"
                style={{ background: "#22163a", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                <h2 className="font-semibold text-foreground">{cfg.title}</h2>

                {rows.length === 0 ? (
                  <p className="text-sm text-muted-foreground">Chưa có mục nào.</p>
                ) : (
                  <ul className="space-y-2">
                    {rows.map((r) => (
                      <li
                        key={r.id}
                        className="flex items-start justify-between gap-3 rounded-xl px-3 py-2.5"
                        style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
                      >
                        <div className="min-w-0">
                          <p className="text-sm text-foreground break-words">{cfg.titleOf(r)}</p>
                          {cfg.subOf(r) && <p className="text-xs text-muted-foreground mt-0.5">{cfg.subOf(r)}</p>}
                          <div className="mt-1 flex flex-wrap items-center gap-3">
                            <span className="inline-flex items-center gap-1 text-[11px]" style={{ color: r.is_verified ? "#7BD8A0" : "#B9A7D6" }}>
                              {r.is_verified ? <CheckCircle2 className="size-3.5" /> : <Clock className="size-3.5" />}
                              {r.is_verified ? "Đã xác minh" : "Chờ xác minh"}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[11px]" style={{ color: r.is_public ? "#C9A6F0" : "#8F84A6" }}>
                              {r.is_public ? <Eye className="size-3.5" /> : <EyeOff className="size-3.5" />}
                              {r.is_public ? "Đang công khai" : "Đang ẩn"}
                            </span>
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            onClick={() => void togglePublic(cfg, r.id, !r.is_public)}
                            disabled={saving}
                            className="rounded-lg px-2 py-1.5 text-xs text-muted-foreground hover:text-foreground disabled:opacity-50"
                            style={{ border: "1px solid rgba(255,255,255,0.12)" }}
                          >
                            {r.is_public ? "Ẩn" : "Công khai"}
                          </button>
                          <button
                            type="button"
                            aria-label="Xoá mục"
                            onClick={() => void deleteItem(cfg, r.id)}
                            disabled={saving}
                            className="shrink-0 rounded-lg p-2 text-muted-foreground hover:text-red-300 disabled:opacity-50"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-white/5">
                  {cfg.fields.map((f) => (
                    <div key={f.name} className={f.textarea ? "sm:col-span-2" : ""}>
                      {f.type === "checkbox" ? (
                        <label className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                          <input
                            type="checkbox"
                            checked={forms[cfg.section]?.[f.name] === "true"}
                            onChange={(e) =>
                              setForms({
                                ...forms,
                                [cfg.section]: { ...forms[cfg.section], [f.name]: e.target.checked ? "true" : "false" },
                              })
                            }
                          />
                          {f.label}
                        </label>
                      ) : (
                        <>
                          <label className={LABEL}>{f.label}</label>
                          {f.textarea ? (
                            <textarea
                              rows={2}
                              className={INPUT}
                              placeholder={f.placeholder}
                              value={forms[cfg.section]?.[f.name] ?? ""}
                              onChange={(e) =>
                                setForms({
                                  ...forms,
                                  [cfg.section]: { ...forms[cfg.section], [f.name]: e.target.value },
                                })
                              }
                            />
                          ) : (
                            <input
                              type={f.type === "number" ? "number" : "text"}
                              className={INPUT}
                              placeholder={f.placeholder}
                              value={forms[cfg.section]?.[f.name] ?? ""}
                              onChange={(e) =>
                                setForms({
                                  ...forms,
                                  [cfg.section]: { ...forms[cfg.section], [f.name]: e.target.value },
                                })
                              }
                            />
                          )}
                        </>
                      )}
                    </div>
                  ))}
                </div>
                <label className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                  <input
                    type="checkbox"
                    checked={forms[cfg.section]?.is_public !== "false"}
                    onChange={(e) =>
                      setForms({
                        ...forms,
                        [cfg.section]: { ...forms[cfg.section], is_public: e.target.checked ? "true" : "false" },
                      })
                    }
                  />
                  Hiển thị mục này trên trang công khai /u/…
                </label>
                <button
                  type="button"
                  onClick={() => void addItem(cfg)}
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium disabled:opacity-60"
                  style={{ background: "rgba(232,160,15,0.16)", color: "#F1C36A", border: "1px solid rgba(232,160,15,0.35)" }}
                >
                  <Plus className="size-4" /> Thêm vào {cfg.title.toLowerCase()}
                </button>
              </section>
            );
          })}
        </>
      )}
    </div>
  );
}
