import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Wallet, Sparkles, ShieldCheck, History, Info } from "lucide-react";

export const dynamic = "force-dynamic";

type WalletBalance = {
  asset: string;
  name: string;
  class: string;
  total: number;
  held: number;
  available: number;
  spendable: boolean;
  transferable: boolean;
  expires: boolean;
};

type WalletTx = {
  id: string;
  type: string;
  status: string;
  created_at: string;
  rule_code: string | null;
  ref_type: string | null;
  ref_id: string | null;
  type_label: string;
  asset: string | null;
  amount: number;
};

type WalletSummary = {
  wallet_id: string;
  balances: WalletBalance[];
  transactions: WalletTx[];
  level: number | null;
  generated_at: string;
};

function formatNumber(n: number): string {
  return new Intl.NumberFormat("vi-VN").format(n);
}

function formatDateTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat("vi-VN", {
      timeZone: "Asia/Ho_Chi_Minh",
      dateStyle: "short",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default async function WalletPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data, error } = await supabase.rpc("wallet_get_summary", { p_limit: 30 });
  const summary = (data ?? null) as unknown as WalletSummary | null;

  const point = summary?.balances?.find((b) => b.asset === "POINT");
  const trust = summary?.balances?.find((b) => b.asset === "TRUST");

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-10">
      <div className="flex items-center gap-3">
        <Link
          href="/app"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="size-4" />
          Về bảng điều khiển
        </Link>
      </div>

      <header className="flex items-start gap-4">
        <div
          className="shrink-0 rounded-2xl p-3"
          style={{ background: "rgba(232,160,15,0.12)", border: "1px solid rgba(232,160,15,0.3)" }}
        >
          <Wallet className="size-8" style={{ color: "#E8A00F" }} />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">NOOI Core</p>
          <h1 className="text-3xl font-bold text-foreground mt-1">Ví NOOI</h1>
          <p className="text-muted-foreground mt-1">
            Điểm thưởng và điểm uy tín của bạn — một ví cho toàn hệ sinh thái NOOI.
          </p>
        </div>
      </header>

      {error && (
        <div className="rounded-xl p-4 text-sm" style={{ background: "rgba(220,60,60,0.12)", border: "1px solid rgba(220,60,60,0.35)" }}>
          Không tải được ví: {error.message}
        </div>
      )}

      {!error && !summary && (
        <div className="rounded-xl p-6 text-center text-muted-foreground" style={{ background: "#22163a", border: "1px solid rgba(255,255,255,0.08)" }}>
          Chưa có dữ liệu ví.
        </div>
      )}

      {summary && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <section
              className="rounded-2xl p-5"
              style={{ background: "#22163a", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              <div className="flex items-center gap-2">
                <Sparkles className="size-5" style={{ color: "#E8A00F" }} />
                <h2 className="font-semibold text-foreground">Điểm thưởng</h2>
              </div>
              <p className="mt-4 text-4xl font-bold" style={{ color: "#E8A00F" }}>
                {formatNumber(point?.available ?? 0)}
                <span className="ml-2 text-base font-normal text-muted-foreground">điểm</span>
              </p>
              {point && point.held > 0 && (
                <p className="mt-1 text-xs text-muted-foreground">
                  Đang tạm giữ: {formatNumber(point.held)} điểm
                </p>
              )}
              <p className="mt-3 text-sm text-muted-foreground">
                Không quy đổi ra tiền, không chuyển nhượng trực tiếp. Dùng để đổi quyền lợi trong hệ sinh thái.
              </p>
            </section>

            <section
              className="rounded-2xl p-5"
              style={{ background: "#22163a", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-5" style={{ color: "#7BD8A0" }} />
                <h2 className="font-semibold text-foreground">Điểm uy tín</h2>
              </div>
              <p className="mt-4 text-4xl font-bold" style={{ color: "#7BD8A0" }}>
                {formatNumber(trust?.available ?? 0)}
                <span className="ml-2 text-base font-normal text-muted-foreground">điểm</span>
              </p>
              <p className="mt-3 text-sm text-muted-foreground">
                Ghi nhận quá trình học, thực hành và đóng góp. Không mua được, không chuyển nhượng.
              </p>
            </section>
          </div>

          <div
            className="flex items-start gap-3 rounded-xl p-4 text-sm text-muted-foreground"
            style={{ background: "rgba(91,42,134,0.22)", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <Info className="size-5 shrink-0 mt-0.5" style={{ color: "#C9A6F0" }} />
            <p>
              Điểm thưởng hết hạn sau 18 tháng kể từ ngày nhận. Điểm uy tín không hết hạn và là căn cứ để lên cấp
              thành viên. Xu dịch vụ NOOI chưa được bật.
            </p>
          </div>

          <section
            className="rounded-2xl p-5"
            style={{ background: "#22163a", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <div className="flex items-center gap-2 mb-4">
              <History className="size-5 text-muted-foreground" />
              <h2 className="font-semibold text-foreground">Lịch sử giao dịch</h2>
            </div>

            {summary.transactions.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Chưa có giao dịch. Viết nhật ký để bắt đầu nhận điểm thưởng.
              </p>
            ) : (
              <ul className="divide-y divide-white/5">
                {summary.transactions.map((tx) => (
                  <li key={tx.id} className="flex items-center justify-between gap-3 py-3">
                    <div className="min-w-0">
                      <p className="text-sm text-foreground truncate">{tx.type_label}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {formatDateTime(tx.created_at)}
                        {tx.rule_code ? ` · ${tx.rule_code}` : ""}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p
                        className="text-base font-semibold"
                        style={{ color: tx.amount >= 0 ? "#7BD8A0" : "#F3A6A6" }}
                      >
                        {tx.amount > 0 ? "+" : ""}
                        {formatNumber(tx.amount)}
                      </p>
                      <p className="text-xs text-muted-foreground">{tx.asset === "TRUST" ? "Uy tín" : "Điểm thưởng"}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </div>
  );
}
