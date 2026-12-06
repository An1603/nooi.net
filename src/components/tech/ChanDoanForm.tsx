"use client";

import { useState, type FormEvent } from "react";

type Props = {
  /** Mã dịch vụ gắn với lead: tong | ban-hang-dai-ly | don-hang-logistics | van-hanh-ai */
  dichVu: string;
  /** Tiêu đề khối form, tuỳ trang. */
  tieuDe?: string;
  /** Câu dẫn dưới tiêu đề. */
  moTa?: string;
};

const QUY_MO = [
  "1 – 5 người",
  "6 – 20 người",
  "21 – 100 người",
  "Trên 100 người",
  "Chưa rõ",
];

const NGAN_SACH = [
  "Dưới 50 triệu",
  "50 – 150 triệu",
  "150 – 300 triệu",
  "Trên 300 triệu",
  "Chưa xác định",
];

const THOI_DIEM = ["Càng sớm càng tốt", "Trong 1 – 2 tháng", "Trong quý này", "Đang tìm hiểu"];

export default function ChanDoanForm({
  dichVu,
  tieuDe = "Nhận chẩn đoán quy trình miễn phí",
  moTa = "Trả lời 5 câu, trong 1 ngày làm việc chúng tôi gửi lại một bản nhận xét ngắn: quy trình nào đang rò rỉ thời gian và tiền, sửa bằng cách nào, và cái gì chưa cần làm.",
}: Props) {
  const [dangGui, setDangGui] = useState(false);
  const [loi, setLoi] = useState<string | null>(null);
  const [xong, setXong] = useState(false);

  async function gui(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoi(null);
    const form = e.currentTarget;
    const data = new FormData(form);
    const ten = String(data.get("ten") ?? "").trim();
    const lienHe = String(data.get("lienHe") ?? "").trim();

    if (ten.length < 2) return setLoi("Cần tên để chúng tôi biết đang nói với ai.");
    if (lienHe.replace(/[^0-9]/g, "").length < 9)
      return setLoi("Số điện thoại/Zalo chưa đúng. Ví dụ: 0912 345 678");

    setDangGui(true);
    try {
      const res = await fetch("/api/tech/chan-doan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ten,
          lienHe,
          email: String(data.get("email") ?? "").trim(),
          dichVu,
          quyMo: String(data.get("quyMo") ?? ""),
          nganSach: String(data.get("nganSach") ?? ""),
          thoiDiem: String(data.get("thoiDiem") ?? ""),
          dangDung: String(data.get("dangDung") ?? ""),
          dau: String(data.get("dau") ?? ""),
          // Bẫy bot: người thật không thấy ô này, bot tự điền.
          website: String(data.get("website") ?? ""),
        }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setLoi(json.error || "Chưa gửi được. Thử lại giúp chúng tôi một lần nữa.");
        return;
      }
      setXong(true);
      form.reset();
    } catch {
      setLoi("Mất kết nối. Thử lại, hoặc nhắn Zalo cho NOOI.");
    } finally {
      setDangGui(false);
    }
  }

  if (xong) {
    return (
      <div className="rounded-2xl border border-primary/40 bg-card p-6 sm:p-8">
        <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">Đã nhận</p>
        <h3 className="mt-2 text-xl font-semibold text-foreground">Cảm ơn bạn đã gửi.</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Chúng tôi đọc từng yêu cầu bằng người thật, không trả lời tự động. Trong 1 ngày làm việc,
          bạn sẽ nhận được một bản nhận xét ngắn về quy trình đang mô tả — kể cả khi kết luận là
          bạn chưa cần thuê ai.
        </p>
        <button
          onClick={() => setXong(false)}
          className="mt-5 text-sm font-medium text-primary hover:underline"
        >
          Gửi yêu cầu khác
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={gui} className="rounded-2xl border border-border bg-card/70 p-5 sm:p-7">
      <h3 className="text-lg font-semibold text-foreground sm:text-xl">{tieuDe}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{moTa}</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-muted-foreground">
            Tên và đơn vị <span className="text-primary">*</span>
          </span>
          <input
            name="ten"
            required
            maxLength={80}
            placeholder="Nguyễn Văn A — Công ty B"
            className="w-full rounded-lg border border-input bg-background/60 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-muted-foreground">
            Điện thoại / Zalo <span className="text-primary">*</span>
          </span>
          <input
            name="lienHe"
            required
            inputMode="tel"
            maxLength={20}
            placeholder="0912 345 678"
            className="w-full rounded-lg border border-input bg-background/60 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-muted-foreground">Email</span>
          <input
            name="email"
            type="email"
            maxLength={120}
            placeholder="ban@congty.vn"
            className="w-full rounded-lg border border-input bg-background/60 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-muted-foreground">Quy mô</span>
          <select
            name="quyMo"
            defaultValue=""
            className="w-full rounded-lg border border-input bg-background/60 px-3 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
          >
            <option value="">Chọn…</option>
            {QUY_MO.map((x) => (
              <option key={x} value={x}>
                {x}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-muted-foreground">
            Ngân sách dự kiến
          </span>
          <select
            name="nganSach"
            defaultValue=""
            className="w-full rounded-lg border border-input bg-background/60 px-3 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
          >
            <option value="">Chọn…</option>
            {NGAN_SACH.map((x) => (
              <option key={x} value={x}>
                {x}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-muted-foreground">
            Khi nào muốn bắt đầu
          </span>
          <select
            name="thoiDiem"
            defaultValue=""
            className="w-full rounded-lg border border-input bg-background/60 px-3 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
          >
            <option value="">Chọn…</option>
            {THOI_DIEM.map((x) => (
              <option key={x} value={x}>
                {x}
              </option>
            ))}
          </select>
        </label>

        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-xs font-medium text-muted-foreground">
            Đang dùng gì để quản lý việc này?
          </span>
          <input
            name="dangDung"
            maxLength={160}
            placeholder="Excel, Zalo, phần mềm cũ, giấy tờ…"
            className="w-full rounded-lg border border-input bg-background/60 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
          />
        </label>

        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-xs font-medium text-muted-foreground">
            Việc gì đang làm bạn mất thời gian nhất?
          </span>
          <textarea
            name="dau"
            rows={4}
            maxLength={1200}
            placeholder="Càng cụ thể càng tốt: 'mỗi sáng mất 2 tiếng đối chiếu COD', 'tính hoa hồng đại lý sai gây tranh cãi'…"
            className="w-full rounded-lg border border-input bg-background/60 px-3 py-2.5 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
          />
        </label>

        {/* Bẫy bot — ẩn với người thật, không dùng hidden để bot vẫn điền được. */}
        <div className="hidden" aria-hidden="true">
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </div>

      {loi && <p className="mt-4 text-sm text-destructive">{loi}</p>}

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={dangGui}
          className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
        >
          {dangGui ? "Đang gửi…" : "Gửi yêu cầu chẩn đoán"}
        </button>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Chúng tôi chỉ dùng thông tin này để trả lời bạn. Không đưa vào danh sách quảng cáo, không
          bán cho bên thứ ba.
        </p>
      </div>
    </form>
  );
}
