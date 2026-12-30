import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const FILE = path.join(process.cwd(), "data", "moi-ngay", "dang-ky.jsonl");

// chặn spam đơn giản: mỗi IP tối đa 3 lần / 10 phút
const hits = new Map<string, number[]>();

function clean(s: unknown, max: number) {
  return String(s ?? "").replace(/[<>]/g, "").trim().slice(0, max);
}

export async function POST(req: Request) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";
    const now = Date.now();
    const arr = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
    if (arr.length >= 3) {
      return NextResponse.json(
        { error: "Bạn đã gửi nhiều lần. Thử lại sau ít phút, hoặc nhắn Zalo trực tiếp." },
        { status: 429 }
      );
    }
    arr.push(now);
    hits.set(ip, arr);

    const body = await req.json().catch(() => ({}));
    const ten = clean(body.ten, 60);
    const lienHe = clean(body.lienHe, 30);
    const cham = clean(body.cham, 30) || "Chưa rõ";
    const traNoi = Boolean(body.traNoi);

    if (!ten || !lienHe) {
      return NextResponse.json({ error: "Cần tên và số Zalo để gửi bản tin." }, { status: 400 });
    }
    const digits = lienHe.replace(/[^0-9]/g, "");
    if (digits.length < 9 || digits.length > 12) {
      return NextResponse.json({ error: "Số Zalo chưa đúng. Ví dụ: 0912 345 678" }, { status: 400 });
    }

    const row = {
      ten,
      lienHe,
      cham,
      traNoi,
      nguon: "nooi.net/moi-ngay",
      luc: new Date().toISOString(),
      ip,
    };

    await fs.mkdir(path.dirname(FILE), { recursive: true });
    await fs.appendFile(FILE, JSON.stringify(row) + "\n", "utf8");

    return NextResponse.json({
      ok: true,
      message: "Đã ghi nhận. Chúng tôi nhắn Zalo trong 24 giờ để xác nhận, rồi bản tin đầu tiên bắt đầu từ 6 giờ sáng hôm sau.",
    });
  } catch (e) {
    console.error("moi-ngay dang-ky:", e);
    return NextResponse.json({ error: "Có lỗi khi ghi nhận, thử lại giúp em." }, { status: 500 });
  }
}
