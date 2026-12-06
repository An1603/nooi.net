import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Nhận yêu cầu chẩn đoán từ tech.nooi.net.
 *
 * - Ghi lead vào `opc_lead` (nguon = "tech", kenh = mã dịch vụ) để mọi lead của
 *   hệ sinh thái nằm cùng một chỗ, cùng một tài khoản quản trị.
 * - Ghi một dòng `opc_hoat_dong` để giữ nguyên nội dung khách khai lúc gửi
 *   (không ghi đè, không mất dấu vết khi sau này sửa `ghi_chu`).
 * - Báo Telegram nếu máy chủ có cấu hình; thiếu cấu hình thì bỏ qua, không lỗi.
 */

const hits = new Map<string, number[]>();

function clean(value: unknown, max: number) {
  return String(value ?? "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, max);
}

function soDienThoaiHopLe(raw: string) {
  const digits = raw.replace(/[^0-9]/g, "");
  return digits.length >= 9 && digits.length <= 12;
}

async function baoTelegram(text: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return;
  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });
  } catch {
    // Báo tin là phụ; lead đã nằm trong cơ sở dữ liệu nên không được làm hỏng yêu cầu.
  }
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function POST(req: Request) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    // Chặn spam: mỗi IP tối đa 3 lần / 10 phút.
    const now = Date.now();
    const arr = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
    if (arr.length >= 3) {
      return NextResponse.json(
        { error: "Bạn đã gửi nhiều lần. Thử lại sau ít phút hoặc nhắn Zalo trực tiếp." },
        { status: 429 },
      );
    }
    arr.push(now);
    hits.set(ip, arr);

    const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;

    // Bẫy bot: ô ẩn có tên "website" — người thật để trống.
    if (clean(body.website, 200)) {
      return NextResponse.json({ ok: true });
    }

    const ten = clean(body.ten, 80);
    const lienHe = clean(body.lienHe, 20);
    const email = clean(body.email, 120);
    const dichVu = clean(body.dichVu, 40) || "tong";
    const quyMo = clean(body.quyMo, 40);
    const nganSach = clean(body.nganSach, 40);
    const thoiDiem = clean(body.thoiDiem, 40);
    const dangDung = clean(body.dangDung, 160);
    const dau = clean(body.dau, 1200);

    if (ten.length < 2) {
      return NextResponse.json({ error: "Cần tên để chúng tôi biết đang nói với ai." }, { status: 400 });
    }
    if (!soDienThoaiHopLe(lienHe)) {
      return NextResponse.json(
        { error: "Số điện thoại/Zalo chưa đúng. Ví dụ: 0912 345 678" },
        { status: 400 },
      );
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Email chưa đúng định dạng." }, { status: 400 });
    }

    const ghiChu = [
      quyMo && `Quy mô: ${quyMo}`,
      nganSach && `Ngân sách: ${nganSach}`,
      thoiDiem && `Bắt đầu: ${thoiDiem}`,
      dangDung && `Đang dùng: ${dangDung}`,
    ]
      .filter(Boolean)
      .join(" · ");

    const supabase = createAdminClient();

    const { data: lead, error } = await supabase
      .from("opc_lead")
      .insert({
        ten,
        email: email || null,
        sdt: lienHe,
        nguon: "tech",
        kenh: dichVu,
        trang_thai: "lead",
        ghi_chu: ghiChu || null,
      })
      .select("id")
      .single();

    if (error) {
      console.error("[tech/chan-doan] ghi opc_lead lỗi:", error.message);
      return NextResponse.json(
        { error: "Hệ thống đang bận. Nhắn Zalo cho NOOI giúp chúng tôi ngay lúc này." },
        { status: 500 },
      );
    }

    // Giữ nguyên lời khách khai, không gộp vào ghi_chu để sau này sửa không mất dấu.
    if (lead?.id && dau) {
      const { error: loiHoatDong } = await supabase.from("opc_hoat_dong").insert({
        lead_id: lead.id,
        loai: "he_thong",
        noi_dung: `Form chẩn đoán tech.nooi.net (${dichVu}): ${dau}`,
      });
      if (loiHoatDong) {
        console.error("[tech/chan-doan] ghi opc_hoat_dong lỗi:", loiHoatDong.message);
      }
    }

    await baoTelegram(
      [
        "<b>Yêu cầu chẩn đoán mới — tech.nooi.net</b>",
        `Dịch vụ: <b>${escapeHtml(dichVu)}</b>`,
        `Tên: ${escapeHtml(ten)}`,
        `Liên hệ: ${escapeHtml(lienHe)}${email ? " · " + escapeHtml(email) : ""}`,
        ghiChu ? escapeHtml(ghiChu) : "",
        dau ? "Nỗi đau: " + escapeHtml(dau.slice(0, 400)) : "",
      ]
        .filter(Boolean)
        .join("\n"),
    );

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[tech/chan-doan] lỗi không mong đợi:", err);
    return NextResponse.json(
      { error: "Có lỗi khi gửi. Thử lại, hoặc nhắn Zalo cho NOOI." },
      { status: 500 },
    );
  }
}
