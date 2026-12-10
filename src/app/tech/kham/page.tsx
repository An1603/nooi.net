import type { Metadata } from "next";
import Link from "next/link";
import ChanDoanForm from "@/components/tech/ChanDoanForm";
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
  },
  {
    so: "02",
    ten: "Nối",
    mo: "Sửa quy trình đau nhất: nối công cụ đang dùng, chạy thật, có cảnh báo lỗi.",
    gia: "31.500.000đ",
    phu: "1.200 USD · 5–10 ngày",
  },
  {
    so: "03",
    ten: "Giữ",
    mo: "Giám sát, sửa khi hỏng, báo cáo tháng, nâng cấp nhỏ trong 4 giờ.",
    gia: "10.500.000đ",
    phu: "400 USD/tháng",
  },
  {
    so: "04",
    ten: "Dựng",
    mo: "Tái cấu trúc hoặc xây mới hệ thống lõi khi cần thay đổi lớn.",
    gia: "từ 158.000.000đ",
    phu: "từ 6.000 USD · 6–12 tuần",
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

export default function KhamSucKhoeAiPage() {
  return (
    <main className="pb-20">
      {/* Hero */}
      <Phan className="pt-10 pb-14 sm:pt-16">
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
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

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <The className="p-4">
                <p className="text-2xl font-semibold text-primary">48 giờ</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Từ lúc nhận đủ dữ liệu đến lúc có báo cáo
                </p>
              </The>
              <The className="p-4">
                <p className="text-2xl font-semibold text-primary">12 trang</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Mỗi kết luận kèm số đo của chính anh
                </p>
              </The>
              <The className="p-4">
                <p className="text-2xl font-semibold text-primary">Hoàn 100%</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Nếu không tìm ra tối thiểu 20 giờ tiết kiệm/tháng
                </p>
              </The>
            </div>
          </div>

          <The nhanManh className="lg:sticky lg:top-24">
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              Anh nhận được
            </p>
            <DanhSach
              items={[
                "Bản đồ 5 quy trình đang ngốn thời gian nhất, kèm số phút mỗi lần và số lần mỗi tháng",
                "Ba điểm nghẽn lớn nhất, quy ra giờ và tiền mỗi năm",
                "Thứ tự ưu tiên: làm gì trước, làm gì sau, bỏ gì",
                "Ba chỗ không nên tự động hoá — và lý do",
                "Ba lựa chọn triển khai với chi phí thật, gồm cả lựa chọn tự làm",
              ]}
            />
            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
              Không có báo cáo mẫu, không có slide chung. Mọi con số là số của anh, đo trong buổi
              khám.
            </p>
          </The>
        </div>
      </Phan>

      {/* Dấu hiệu */}
      <Phan className="py-12">
        <Nhan>Khi nào nên khám</Nhan>
        <TieuDe>Nếu có ba trong sáu dấu hiệu này, đã đến lúc đo lại</TieuDe>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {DAU_HIEU.map((d) => (
            <The key={d} className="p-5">
              <p className="text-sm leading-relaxed text-muted-foreground">{d}</p>
            </The>
          ))}
        </div>
      </Phan>

      {/* 48 giờ */}
      <Phan className="py-12" id="quy-trinh">
        <Nhan>Cách làm</Nhan>
        <TieuDe>48 giờ, năm mốc, không có bước nào là “để mai tính”</TieuDe>
        <div className="mt-8 grid gap-3">
          {MOC_48H.map((m) => (
            <div
              key={m.gio}
              className="grid gap-2 rounded-2xl border border-border bg-card/60 p-5 sm:grid-cols-[120px_1fr_1fr] sm:items-center sm:gap-6"
            >
              <p className="text-sm font-semibold text-primary">{m.gio}</p>
              <p className="text-sm leading-relaxed text-foreground">{m.viec}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{m.ra}</p>
            </div>
          ))}
        </div>
      </Phan>

      {/* Báo cáo */}
      <Phan className="py-12">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <Nhan>Báo cáo</Nhan>
            <TieuDe>Mười hai trang, không có trang nào để trang trí</TieuDe>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Báo cáo viết để người không kỹ thuật đọc được và để người kỹ thuật kiểm tra lại được.
              Mọi con số đều có cách đo ghi kèm.
            </p>
            <div className="mt-6">
              <DanhSach items={BAO_CAO} />
            </div>
          </div>
          <The nhanManh>
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              Trang 9 — phần bán được niềm tin
            </p>
            <TieuDe as="h3" className="mt-2">
              Bốn việc chúng tôi khuyên đừng tự động hoá
            </TieuDe>
            <div className="mt-4">
              <DanhSach items={KHONG_LAM} />
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Nếu báo cáo chỉ toàn lời khuyên “nên làm”, nó là bản chào hàng. Chúng tôi viết cả
              phần từ chối.
            </p>
          </The>
        </div>
      </Phan>

      {/* Bốn bậc */}
      <Phan className="py-12" id="bon-bac">
        <Nhan>Thang dịch vụ</Nhan>
        <TieuDe>Bốn bậc, đi đúng thứ tự thì không phải trả tiền cho việc đoán</TieuDe>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Khám trước, can thiệp sau. Không ai mổ khi chưa chụp phim — và cũng không ai nên dựng lại
          hệ thống khi chưa biết chỗ nào đang rò rỉ thời gian.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BON_BAC.map((b) => (
            <The key={b.so} nhanManh={b.dang} className="flex flex-col">
              <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                Bậc {b.so}
              </p>
              <p className="mt-2 text-xl font-semibold text-foreground">{b.ten}</p>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{b.mo}</p>
              <p className="mt-4 text-lg font-semibold text-foreground">{b.gia}</p>
              <p className="text-xs text-muted-foreground">{b.phu}</p>
              {b.dang ? (
                <p className="mt-3 rounded-full bg-primary/15 px-3 py-1 text-center text-xs font-medium text-primary">
                  Bắt đầu ở đây
                </p>
              ) : null}
            </The>
          ))}
        </div>
        <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
          Giá quy đổi theo tỷ giá 26.300đ/USD tại thời điểm đăng; thanh toán bằng VND. Bậc 4 báo
          giá riêng sau khi khám, vì phạm vi phụ thuộc hệ thống hiện có.
        </p>
      </Phan>

      {/* Cam kết */}
      <Phan className="py-12">
        <The nhanManh className="p-6 sm:p-10">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <Nhan>Cam kết ghi trong hợp đồng</Nhan>
              <TieuDe>Không tìm ra 20 giờ tiết kiệm mỗi tháng, hoàn 100% phí khám</TieuDe>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Chúng tôi dám cam kết vì doanh nghiệp từ 10 người trở lên gần như luôn có trên 20
                giờ mỗi tháng bị mất vào việc máy làm được. Nếu công ty anh là ngoại lệ, anh không
                mất gì ngoài 48 giờ chờ — và biết được mình đang làm tốt.
              </p>
            </div>
            <div className="lg:text-right">
              <p className="text-3xl font-semibold text-primary sm:text-4xl">100%</p>
              <p className="mt-1 text-xs text-muted-foreground">hoàn lại nếu không đạt</p>
            </div>
          </div>
        </The>
      </Phan>

      {/* FAQ */}
      <Phan className="py-12">
        <Nhan>Câu hỏi thường gặp</Nhan>
        <TieuDe>Sáu câu khách hay hỏi nhất</TieuDe>
        <div className="mt-8 grid gap-3">
          {FAQ.map((f) => (
            <details key={f.h} className="group rounded-2xl border border-border bg-card/60 p-5">
              <summary className="cursor-pointer list-none text-sm font-semibold text-foreground marker:hidden">
                <span className="mr-2 text-primary">+</span>
                {f.h}
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.d}</p>
            </details>
          ))}
        </div>
      </Phan>

      {/* Form */}
      <Phan className="py-12" id="gui-yeu-cau">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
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
          </div>
          <ChanDoanForm
            dichVu="kham-48h"
            tieuDe="Đặt khám sức khoẻ AI 48 giờ"
            moTa="Năm câu, khoảng hai phút. Chúng tôi trả lời trong một ngày làm việc, kèm nhận xét ngắn và bước tiếp theo — không spam, không gọi liên tục."
          />
        </div>
      </Phan>
    </main>
  );
}
