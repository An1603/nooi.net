import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ChanDoanForm from "@/components/tech/ChanDoanForm";
import KhamVisual from "@/components/tech/KhamVisual";
import Reveal from "@/components/tech/Reveal";
import { DanhSach, Nhan, Nut, Phan, The, TieuDe } from "@/components/tech/TechUI";

export const metadata: Metadata = {
  title: "Khám sức khoẻ AI 48 giờ — biết chính xác mỗi tháng đang mất bao nhiêu giờ",
  description:
    "Khám 48 giờ: đo thời gian thật của 5 quy trình, chỉ ra chỗ nên và không nên tự động hoá, kèm báo cáo 12 trang và buổi trình bày 45 phút. Phí 6.500.000đ, hoàn 100% nếu không tìm ra tối thiểu 20 giờ tiết kiệm mỗi tháng.",
  keywords: [
    "khám sức khoẻ AI", "audit tự động hoá", "tư vấn chuyển đổi số", "tự động hoá quy trình",
    "AI cho doanh nghiệp", "đánh giá quy trình", "NOOI Tech",
  ],
  openGraph: {
    title: "Khám sức khoẻ AI 48 giờ | NOOI Tech",
    description:
      "Đo thời gian thật, chỉ ra điểm nghẽn, nói thẳng cái gì không nên tự động hoá. Báo cáo 12 trang trong 48 giờ.",
    locale: "vi_VN",
    type: "website",
    siteName: "NOOI Tech",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/kham" },
};

const DAU_HIEU = [
  "Mỗi tuần có người ngồi 3–4 tiếng để chép dữ liệu từ công cụ này sang công cụ khác",
  "Cùng một con số nằm trong ba bảng tính khác nhau và không ai biết bản nào đúng",
  "Báo cáo tháng làm tay, xong thì đã quá cũ để ra quyết định",
  "Khách nhắn nhiều kênh, trả lời chậm, không ai biết đã trả lời ai",
  "Đã mua công cụ AI nhưng mỗi người dùng một kiểu, không ai kiểm tra AI đã nói gì với khách",
  "Quy trình nằm trong đầu một người; người đó nghỉ là cả phòng dừng",
];

const BON_BAC = [
  {
    so: "01",
    ten: "Khám",
    mo: "Biết chính xác đang mất gì, ở đâu, bao nhiêu giờ mỗi tháng.",
    gia: "6.500.000đ",
    phu: "250 USD · 2 ngày",
    dang: true,
    icon: "kham",
  },
  {
    so: "02",
    ten: "Nối",
    mo: "Sửa quy trình đau nhất: nối công cụ đang dùng, chạy thật, có cảnh báo lỗi.",
    gia: "31.500.000đ",
    phu: "1.200 USD · 5–10 ngày",
    icon: "noi",
  },
  {
    so: "03",
    ten: "Giữ",
    mo: "Giám sát, sửa khi hỏng, báo cáo tháng, nâng cấp nhỏ trong 4 giờ.",
    gia: "10.500.000đ",
    phu: "400 USD/tháng",
    icon: "giu",
  },
  {
    so: "04",
    ten: "Dựng",
    mo: "Tái cấu trúc hoặc xây mới hệ thống lõi khi cần thay đổi lớn.",
    gia: "từ 158.000.000đ",
    phu: "từ 6.000 USD · 6–12 tuần",
    icon: "dung",
  },
];

const MOC_48H = [
  {
    gio: "Giờ 0",
    viec: "Gọi 45 phút, hỏi 30 câu theo bộ chuẩn",
    ra: "Anh xác nhận 3 việc đau nhất và ai quyết định",
  },
  {
    gio: "Giờ 1–6",
    viec: "Đo thời gian thật: cho xem màn hình lúc làm, bấm giờ, đếm số lần nhập lại",
    ra: "Mỗi quy trình có một con số, không phải cảm nhận",
  },
  {
    gio: "Giờ 6–7",
    viec: "Chấm điểm 8 quy trình theo 7 tiêu chí, xếp hạng",
    ra: "Biết cái nào làm ngay, cái nào bỏ",
  },
  {
    gio: "Giờ 24",
    viec: "Viết báo cáo 12 trang",
    ra: "Bản gửi được cho ban giám đốc",
  },
  {
    gio: "Giờ 48",
    viec: "Trình bày 45 phút, kết thúc bằng ba lựa chọn",
    ra: "Anh quyết định, không bị bán",
  },
];

const BAO_CAO = [
  "Trang 2: tóm tắt cho người bận — 3 phát hiện, 3 con số, 3 việc nên làm",
  "Trang 3: bản đồ hệ thống hiện tại và luồng dữ liệu giữa các công cụ",
  "Trang 4–5: năm điểm nghẽn, mỗi điểm có số đo và hậu quả bằng giờ và tiền",
  "Trang 6: chi phí vô hình — số giờ mỗi tháng × lương × 12 tháng",
  "Trang 7: bảng ưu tiên 8 quy trình theo thang điểm 100",
  "Trang 8: ba việc nên làm trong 30 ngày và kết quả kỳ vọng",
  "Trang 9: ba việc KHÔNG nên tự động hoá, và lý do",
  "Trang 10: ba lựa chọn — tự làm, nối một quy trình, hoặc dựng lại",
  "Trang 11: rủi ro và cách kiểm soát",
  "Trang 12: phụ lục dữ liệu thô để người khác kiểm tra lại được",
];

const KHONG_LAM = [
  "Không tự động hoá việc mà mỗi lần làm một kiểu khác nhau — chi phí xây lớn hơn tiết kiệm",
  "Không tự động hoá bước mà sai một lần là mất khách hoặc sai sổ — chỗ đó cần người duyệt",
  "Không tự động hoá khi dữ liệu nguồn chưa sạch — máy sẽ khuếch đại cái sai nhanh hơn",
  "Không mua thêm công cụ trước khi biết công cụ đang có bỏ sót gì",
];

const FAQ = [
  {
    h: "48 giờ là 48 giờ làm việc hay 48 giờ đồng hồ?",
    d: "48 giờ làm việc, tính từ lúc nhận đủ dữ liệu: 1 cuộc gọi, 3 tệp, và ảnh chụp màn hình quy trình. Nếu anh gửi đủ trong buổi sáng, chiều mai có báo cáo.",
  },
  {
    h: "Nếu công ty tôi không có số liệu gì thì sao?",
    d: "Vẫn khám được. Chúng tôi đo bằng cách xem anh làm một lần và bấm giờ, thay vì đọc báo cáo có sẵn. Chỉ cần anh chỉ ra người đang làm việc đó.",
  },
  {
    h: "Hoàn tiền thật hay chỉ nói?",
    d: "Thật, ghi trong hợp đồng. Nếu báo cáo không chỉ ra được tối thiểu 20 giờ tiết kiệm mỗi tháng, chúng tôi hoàn 100% phí khám. Chúng tôi chịu rủi ro này vì gần như chắc chắn tìm ra — doanh nghiệp 10 người trở lên hiếm khi dưới mức đó.",
  },
  {
    h: "Báo cáo xong rồi tôi tự làm được không?",
    d: "Được, và chúng tôi nói thẳng phần nào tự làm được, phần nào không. Báo cáo có trang riêng cho việc này. Rất nhiều khách tự làm một phần rồi quay lại nhờ phần khó.",
  },
  {
    h: "Có bị bán thêm gì trong buổi trình bày không?",
    d: "Có ba lựa chọn, trong đó một lựa chọn là tự làm với chi phí 0. Chúng tôi nói rõ lựa chọn đó thường dừng ở đâu, để anh quyết định có đáng thuê hay không.",
  },
  {
    h: "Dữ liệu của tôi có bị dùng cho khách khác không?",
    d: "Không. Dữ liệu khách bị xoá trong 30 ngày sau bàn giao. Nếu dùng làm ví dụ năng lực, chỉ dùng dạng ẩn danh và có sự đồng ý bằng văn bản.",
  },
];

const ICON: Record<string, string> = {
  kham: "M4 12h3l2-5 3 10 2-5h6",
  noi: "M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M6 7h12v3a6 6 0 0 1-12 0V7Zm6 9v4",
  giu: "M12 3l7 3v5c0 4.4-3 8.4-7 10-4-1.6-7-5.6-7-10V6l7-3Zm-2.5 9 1.8 1.8L15 10",
  dung: "M4 21V8l8-5 8 5v13M9 21v-6h6v6M4 21h16",
};

export default function KhamSucKhoeAiPage() {
  return (
    <main className="relative overflow-hidden pb-20">
      {/* Nền: hai quầng sáng rất nhẹ + lưới mờ. Không ảnh, không JS. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px] overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute -top-10 right-[-140px] h-[420px] w-[420px] rounded-full bg-accent/10 blur-[110px]" />
        <div className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(60%_50%_at_50%_0%,black,transparent)]" />
      </div>

      {/* Hero */}
      <Phan className="pt-10 pb-16 sm:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <Nhan>Phòng khám vận hành số · NOOI Tech</Nhan>
            <TieuDe as="h1">
              Khám sức khoẻ AI 48 giờ: biết chính xác mỗi tháng công ty đang mất bao nhiêu giờ
            </TieuDe>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Chúng tôi đo thời gian thật của 5 quy trình đang ngốn thời gian nhất, chỉ ra chỗ nên
              tự động hoá và chỗ <span className="text-foreground">không nên</span>, rồi trao anh
              một báo cáo 12 trang cùng một buổi trình bày 45 phút. Không cần mua gì thêm.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Nut href="#gui-yeu-cau">Đặt khám — 6.500.000đ</Nut>
              <Nut href="#bon-bac" kieu="vien">
                Xem bốn bậc dịch vụ
              </Nut>
            </div>

            <div className="mt-9 grid gap-3 sm:grid-cols-3">
              {[
                ["48 giờ", "Từ lúc nhận đủ dữ liệu đến lúc có báo cáo"],
                ["12 trang", "Mỗi kết luận kèm số đo của chính anh"],
                ["Hoàn 100%", "Nếu không tìm ra tối thiểu 20 giờ/tháng"],
              ].map(([so, mo], i) => (
                <Reveal key={so} delay={80 + i * 90}>
                  <The className="h-full p-4 transition-colors hover:border-primary/40">
                    <p className="text-2xl font-semibold text-primary">{so}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{mo}</p>
                  </The>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={120}>
            <KhamVisual className="mx-auto max-w-md lg:max-w-none" />
          </Reveal>
        </div>
      </Phan>

      {/* Dấu hiệu */}
      <Phan className="py-14">
        <Reveal>
          <Nhan>Khi nào nên khám</Nhan>
          <TieuDe>Nếu có ba trong sáu dấu hiệu này, đã đến lúc đo lại</TieuDe>
        </Reveal>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {DAU_HIEU.map((d, i) => (
            <Reveal key={d} delay={(i % 2) * 70}>
              <The className="group h-full p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40">
                <div className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary transition-transform duration-300 group-hover:scale-150" />
                  <p className="text-sm leading-relaxed text-muted-foreground">{d}</p>
                </div>
              </The>
            </Reveal>
          ))}
        </div>
      </Phan>

      {/* 48 giờ */}
      <Phan className="py-14" id="quy-trinh">
        <Reveal>
          <Nhan>Cách làm</Nhan>
          <TieuDe>48 giờ, năm mốc, không có bước nào là “để mai tính”</TieuDe>
        </Reveal>
        <div className="relative mt-9">
          <span
            aria-hidden
            className="absolute top-2 bottom-2 left-[3px] w-px bg-gradient-to-b from-primary/60 via-primary/25 to-transparent sm:hidden"
          />
          <div className="space-y-3">
            {MOC_48H.map((m, i) => (
              <Reveal key={m.gio} delay={i * 70}>
                <div className="relative grid gap-2 rounded-2xl border border-border bg-card/60 p-5 pl-8 transition-colors hover:border-primary/35 sm:grid-cols-[110px_1fr_1fr] sm:items-center sm:gap-6 sm:pl-5">
                  <span
                    aria-hidden
                    className="absolute top-6 left-0 h-2 w-2 rounded-full bg-primary shadow-[0_0_12px_2px_rgba(96,165,250,0.55)] sm:hidden"
                  />
                  <p className="text-sm font-semibold text-primary">{m.gio}</p>
                  <p className="text-sm leading-relaxed text-foreground">{m.viec}</p>
                  <p className="text-sm leading-relaxed text-muted-foreground">{m.ra}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Phan>

      {/* Báo cáo */}
      <Phan className="py-14">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <Nhan>Báo cáo</Nhan>
            <TieuDe>Mười hai trang, không có trang nào để trang trí</TieuDe>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Báo cáo viết để người không kỹ thuật đọc được và để người kỹ thuật kiểm tra lại được.
              Mọi con số đều có cách đo ghi kèm.
            </p>
            <div className="mt-6">
              <DanhSach items={BAO_CAO} />
            </div>
          </Reveal>
          <Reveal delay={110}>
            <The nhanManh className="h-full">
              <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                Trang 9 — phần bán được niềm tin
              </p>
              <TieuDe as="h3" className="mt-2">
                Bốn việc chúng tôi khuyên đừng tự động hoá
              </TieuDe>
              <ul className="mt-5 space-y-2.5">
                {KHONG_LAM.map((k, i) => (
                  <li
                    key={k}
                    className="flex gap-3 rounded-xl border border-border/70 bg-background/40 p-3"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-destructive/40 text-[10px] font-semibold text-destructive">
                      ✕
                    </span>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      <span className="mr-1 text-foreground">{String(i + 1)}.</span>
                      {k}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                Nếu báo cáo chỉ toàn lời khuyên “nên làm”, nó là bản chào hàng. Chúng tôi viết cả
                phần từ chối.
              </p>
            </The>
          </Reveal>
        </div>
      </Phan>

      {/* Ảnh + cam kết */}
      <Phan className="py-14">
        <Reveal>
          <div className="overflow-hidden rounded-[1.75rem] border border-border bg-card/60">
            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              <div className="flex flex-col justify-center p-6 sm:p-10">
                <Nhan>Cam kết ghi trong hợp đồng</Nhan>
                <TieuDe as="h3">
                  Không tìm ra 20 giờ tiết kiệm mỗi tháng, hoàn 100% phí khám
                </TieuDe>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Chúng tôi dám cam kết vì doanh nghiệp từ 10 người trở lên gần như luôn có trên 20
                  giờ mỗi tháng bị mất vào việc máy làm được. Nếu công ty anh là ngoại lệ, anh
                  không mất gì ngoài 48 giờ chờ — và biết được mình đang làm tốt.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-primary/15 px-4 py-2 text-sm font-semibold text-primary">
                    100% hoàn lại
                  </span>
                  <span className="text-xs text-muted-foreground">ghi trong Điều 4 hợp đồng</span>
                </div>
              </div>

              <div className="relative min-h-[240px] lg:min-h-[360px]">
                <Image
                  src="/images/kham-hero.webp"
                  alt="Bàn làm việc ban đêm, màn hình hiện sơ đồ quy trình, ánh sáng vàng ấm"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  quality={72}
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent lg:bg-gradient-to-r lg:from-card/90 lg:via-card/10 lg:to-transparent" />
              </div>
            </div>
          </div>
        </Reveal>
      </Phan>

      {/* Bốn bậc */}
      <Phan className="py-14" id="bon-bac">
        <Reveal>
          <Nhan>Thang dịch vụ</Nhan>
          <TieuDe>Bốn bậc, đi đúng thứ tự thì không phải trả tiền cho việc đoán</TieuDe>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Khám trước, can thiệp sau. Không ai mổ khi chưa chụp phim — và cũng không ai nên dựng
            lại hệ thống khi chưa biết chỗ nào đang rò rỉ thời gian.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BON_BAC.map((b, i) => (
            <Reveal key={b.so} delay={i * 80}>
              <The
                nhanManh={b.dang}
                className="group flex h-full flex-col transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_18px_50px_-24px_rgba(96,165,250,0.5)]"
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                    Bậc {b.so}
                  </p>
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5 text-primary/70 transition-colors group-hover:text-primary"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d={ICON[b.icon]} />
                  </svg>
                </div>
                <p className="mt-3 text-xl font-semibold text-foreground">{b.ten}</p>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{b.mo}</p>
                <p className="mt-4 text-lg font-semibold text-foreground">{b.gia}</p>
                <p className="text-xs text-muted-foreground">{b.phu}</p>
                {b.dang ? (
                  <p className="mt-3 rounded-full bg-primary/15 px-3 py-1 text-center text-xs font-medium text-primary">
                    Bắt đầu ở đây
                  </p>
                ) : null}
              </The>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
          Giá quy đổi theo tỷ giá 26.300đ/USD tại thời điểm đăng; thanh toán bằng VND. Bậc 4 báo
          giá riêng sau khi khám, vì phạm vi phụ thuộc hệ thống hiện có.
        </p>
      </Phan>

      {/* FAQ */}
      <Phan className="py-14">
        <Reveal>
          <Nhan>Câu hỏi thường gặp</Nhan>
          <TieuDe>Sáu câu khách hay hỏi nhất</TieuDe>
        </Reveal>
        <div className="mt-8 grid gap-3">
          {FAQ.map((f, i) => (
            <Reveal key={f.h} delay={i * 50}>
              <details className="group rounded-2xl border border-border bg-card/60 p-5 transition-colors hover:border-primary/25 open:border-primary/30">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-foreground marker:hidden">
                  <span>{f.h}</span>
                  <span className="text-lg leading-none text-primary transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.d}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </Phan>

      {/* Form */}
      <Phan className="py-14" id="gui-yeu-cau">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <Nhan>Đặt khám</Nhan>
            <TieuDe as="h2">Gửi năm dòng về chỗ đang đau nhất</TieuDe>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Chúng tôi đọc từng yêu cầu bằng người thật. Trong một ngày làm việc, anh nhận lại một
              nhận xét ngắn: quy trình nào đáng khám trước, và ước lượng sơ bộ số giờ đang mất —
              kể cả khi kết luận là anh chưa cần thuê ai.
            </p>
            <div className="mt-6 space-y-3 text-sm text-muted-foreground">
              <p>
                <span className="text-foreground">Phí khám:</span> 6.500.000đ (250 USD), thanh toán
                một lần, xuất hoá đơn.
              </p>
              <p>
                <span className="text-foreground">Thời gian:</span> 48 giờ làm việc sau khi nhận đủ
                dữ liệu.
              </p>
              <p>
                <span className="text-foreground">Không phù hợp nếu:</span> công ty dưới 5 người,
                hoặc chưa có quy trình nào lặp lại hằng tuần.
              </p>
            </div>
            <div className="mt-6 text-sm">
              <Link href="/dich-vu" className="text-primary hover:underline">
                Xem tất cả dịch vụ của NOOI Tech →
              </Link>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <ChanDoanForm
              dichVu="kham-48h"
              tieuDe="Đặt khám sức khoẻ AI 48 giờ"
              moTa="Năm câu, khoảng hai phút. Chúng tôi trả lời trong một ngày làm việc, kèm nhận xét ngắn và bước tiếp theo — không spam, không gọi liên tục."
            />
          </Reveal>
        </div>
      </Phan>
    </main>
  );
}
