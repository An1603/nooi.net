import type { Metadata } from "next";
import Link from "next/link";
import ChanDoanForm from "@/components/tech/ChanDoanForm";
import { DanhSach, Nhan, Nut, Phan, The, TieuDe } from "@/components/tech/TechUI";

export const metadata: Metadata = {
  title: "Quản lý vận hành nội bộ – hành chính – pháp lý, có AI",
  description:
    "Hệ thống vận hành nội bộ: đơn từ và phê duyệt, hồ sơ pháp lý có hạn, hợp đồng có mốc, kho tri thức và trợ lý AI trả lời có trích dẫn, có người duyệt.",
  alternates: { canonical: "/van-hanh-ai" },
};

const DAU_HIEU = [
  "Quy trình nằm trong đầu một người; người đó nghỉ là cả phòng dừng",
  "Giấy phép, bảo hiểm, hợp đồng hết hạn mà không ai nhớ cho tới khi bị nhắc",
  "Hồ sơ pháp lý nằm trong nhiều thư mục, tên tệp mỗi người đặt một kiểu",
  "Nhân viên mới mất cả tháng chỉ để biết \"việc này thì hỏi ai, theo mẫu nào\"",
  "Công văn đến không ai theo dõi, đến khi có việc mới lục lại",
  "Mua vài công cụ AI nhưng mỗi người dùng một kiểu, không ai biết AI đã trả lời gì cho khách",
];

const TINH_NANG = [
  {
    nhom: "Đơn từ & phê duyệt",
    y: [
      "Nghỉ phép, tạm ứng, mua hàng, đề nghị thanh toán — mỗi loại một biểu mẫu",
      "Luồng duyệt theo cấp, theo số tiền, theo phòng ban; uỷ quyền khi người duyệt vắng",
      "Trạng thái rõ: chờ ai, đã bao lâu, quá hạn thì báo ai",
      "Lưu toàn bộ lịch sử: ai gửi, ai duyệt, sửa gì, lúc nào",
    ],
  },
  {
    nhom: "Hồ sơ pháp lý & hợp đồng",
    y: [
      "Mỗi hồ sơ có loại, số, ngày hiệu lực, ngày hết hạn, người phụ trách, tệp đính kèm",
      "Nhắc trước 90/60/30 ngày, tự động gửi cho người phụ trách",
      "Hợp đồng có mốc thanh toán và mốc nghiệm thu, nhắc trước mỗi mốc",
      "Bản thay thế, phụ lục, gia hạn — nối đúng chuỗi, không có hai bản \"đang hiệu lực\"",
    ],
  },
  {
    nhom: "Văn bản đến – đi",
    y: [
      "Văn bản đến: số đến, ngày, đơn vị gửi, người xử lý, hạn xử lý",
      "Văn bản đi: số đi theo văn thư, mẫu trình bày chuẩn, gắn hồ sơ liên quan",
      "Tìm lại theo số, theo đơn vị, theo nội dung — không phải mở thư mục",
      "Xuất danh mục văn bản theo kỳ để phục vụ kiểm tra",
    ],
  },
  {
    nhom: "Kho tri thức & trợ lý AI",
    y: [
      "Tài liệu nội bộ được đưa vào kho có phân quyền: ai trong phòng nào đọc được gì",
      "Trợ lý AI trả lời dựa trên chính tài liệu đó, kèm tên tệp và đoạn trích",
      "Không có tài liệu thì trả lời \"không tìm thấy\" — không tự suy diễn",
      "Câu hỏi và câu trả lời đều ghi nhật ký, xem lại được",
    ],
  },
  {
    nhom: "Kiểm soát AI",
    y: [
      "AI chỉ đọc – tóm tắt – soạn nháp; gửi ra ngoài hay động vào tiền thì phải có người duyệt",
      "Mỗi phòng ban có thể bị giới hạn phạm vi tài liệu được đọc",
      "Công tắc tắt toàn bộ AI cho một phòng hoặc toàn công ty",
      "Tuỳ mức bảo mật: chạy mô hình trong nước hoặc mô hình nội bộ, dữ liệu không rời hệ thống",
    ],
  },
  {
    nhom: "Nhân sự & bàn giao",
    y: [
      "Danh sách nhân sự, phòng ban, chức danh, người quản lý trực tiếp",
      "Bàn giao khi nghỉ/chuyển: danh mục việc, hồ sơ, tài khoản cần chuyển",
      "Sổ tay quy trình: mỗi quy trình có người chịu trách nhiệm và bước cụ thể",
      "Một tài khoản NOOI cho nhân sự, dùng chung với các hệ thống khác của công ty",
    ],
  },
];

const KET_QUA = [
  ["Người mới hỏi \"việc này làm thế nào\"", "Tra trong sổ tay quy trình hoặc hỏi trợ lý AI, không phải chờ người cũ"],
  ["Hồ sơ sắp hết hạn", "Có thông báo trước 90/60/30 ngày, có người chịu trách nhiệm"],
  ["Tìm lại một công văn cũ", "Tìm theo số hoặc nội dung trong vài giây"],
  ["Biết AI đã nói gì với khách", "Có nhật ký từng câu hỏi, từng câu trả lời, từng tài liệu được trích"],
  ["Khi một người nghỉ", "Danh mục bàn giao có sẵn, không phải dựng lại từ đầu"],
];

const FAQ = [
  {
    q: "AI có đọc hết tài liệu của công ty không?",
    a: "Chỉ đọc tài liệu được đưa vào kho và được cấp quyền cho đúng người hỏi. Tài liệu của phòng nào thì phòng khác không thấy, trừ khi bạn mở quyền.",
  },
  {
    q: "Dữ liệu có bị gửi ra nước ngoài không?",
    a: "Tuỳ lựa chọn của bạn. Phương án mặc định là chạy mô hình đặt tại máy chủ bạn kiểm soát, dữ liệu không rời hệ thống. Nếu dùng mô hình đám mây để tiết kiệm chi phí, chúng tôi nêu rõ nhà cung cấp và phần dữ liệu nào được gửi.",
  },
  {
    q: "Có thay được Google Drive / Office hiện tại không?",
    a: "Không cần thay. Hệ thống quản lý hồ sơ, hạn và người phụ trách; tệp vẫn có thể nằm trên Drive hoặc SharePoint và được liên kết tới. Việc bạn có thêm là lớp quản trị, không phải chỗ lưu tệp.",
  },
  {
    q: "Làm sao để AI không bịa?",
    a: "Ba ràng buộc: chỉ trả lời từ đoạn tài liệu tìm thấy, buộc hiện tên tệp và đoạn trích, và trả lời \"không tìm thấy\" khi không đủ căn cứ. Ngoài ra mọi câu trả lời đều ghi nhật ký để soát lại.",
  },
  {
    q: "Hợp đồng và hồ sơ có giá trị pháp lý không?",
    a: "Hệ thống quản lý bản lưu và mốc thời gian. Giá trị pháp lý thuộc về bản gốc có ký, đóng dấu; hệ thống giúp bạn không bỏ sót hạn, không mất bản, và biết bản nào là bản đang hiệu lực.",
  },
];

export default function VanHanhAI() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a0a2e] via-[#2a1a3e] to-[#1a0a2e]" />
        <div className="absolute -right-10 top-0 h-72 w-72 rounded-full bg-violet-500/10 blur-[90px]" />

        <Phan className="relative py-14 sm:py-20">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3.5 py-1.5 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Vận hành nội bộ · Hành chính · Pháp lý · AI
          </p>

          <TieuDe as="h1" className="max-w-3xl">
            Quy trình, hồ sơ và câu trả lời — nằm trong hệ thống, không nằm trong đầu một người.
          </TieuDe>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Hệ thống giữ đơn từ và luồng duyệt, hồ sơ pháp lý có hạn, hợp đồng có mốc thanh toán, và
            một kho tài liệu nội bộ mà trợ lý AI đọc được — trả lời kèm trích dẫn, có người duyệt
            trước khi bất cứ thứ gì ra ngoài.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Nut href="#chan-doan">Nhận chẩn đoán miễn phí</Nut>
            <Nut href="/ban-hang-dai-ly" kieu="vien">
              Xem hệ thống bán hàng
            </Nut>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              ["Đơn từ", "Biết đang chờ ai"],
              ["Hồ sơ", "Nhắc trước khi hết hạn"],
              ["AI", "Trả lời có trích dẫn"],
              ["Quyền", "Theo vai trò, có nhật ký"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl border border-border bg-card/40 px-4 py-3">
                <dt className="text-[11px] tracking-[0.12em] text-muted-foreground uppercase">{k}</dt>
                <dd className="mt-1 text-sm font-medium text-foreground">{v}</dd>
              </div>
            ))}
          </dl>
        </Phan>
      </section>

      <Phan className="py-16">
        <Nhan>Chuyện thường gặp</Nhan>
        <TieuDe className="max-w-2xl">Sáu dấu hiệu cho thấy công ty đang vận hành bằng trí nhớ.</TieuDe>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {DAU_HIEU.map((x) => (
            <li
              key={x}
              className="flex gap-3 rounded-xl border border-border bg-card/40 px-4 py-3 text-sm leading-relaxed text-muted-foreground"
            >
              <span aria-hidden className="mt-0.5 text-primary">
                ✕
              </span>
              <span>{x}</span>
            </li>
          ))}
        </ul>
      </Phan>

      <Phan className="py-16">
        <Nhan>Chúng tôi xây gì</Nhan>
        <TieuDe className="max-w-2xl">Sáu khối, bắt đầu từ chỗ đang đau nhất.</TieuDe>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {TINH_NANG.map((t) => (
            <The key={t.nhom}>
              <h3 className="text-base font-semibold text-foreground">{t.nhom}</h3>
              <div className="mt-3">
                <DanhSach items={t.y} />
              </div>
            </The>
          ))}
        </div>
      </Phan>

      <Phan className="py-16">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <The nhanManh>
            <Nhan>Cơ chế then chốt</Nhan>
            <TieuDe as="h3">Ba ràng buộc khiến AI ở đây dùng được trong công việc thật</TieuDe>
            <div className="mt-4">
              <DanhSach
                items={[
                  "Chỉ trả lời từ đoạn tài liệu tìm thấy trong phạm vi được cấp quyền; không đủ căn cứ thì nói không tìm thấy",
                  "Mỗi câu trả lời buộc kèm tên tệp và đoạn trích để người đọc tự kiểm",
                  "Mọi câu hỏi, câu trả lời và tài liệu được trích đều ghi nhật ký; có công tắc tắt toàn bộ",
                  "AI soạn nháp, người duyệt mới gửi — không có đường nào để AI tự gửi ra ngoài",
                ]}
              />
            </div>
          </The>

          <div className="space-y-4">
            <The>
              <Nhan>Kết quả</Nhan>
              <TieuDe as="h3">Đo bằng việc bạn đang làm</TieuDe>
              <div className="mt-4 space-y-3">
                {KET_QUA.map(([viec, ketQua]) => (
                  <div key={viec} className="border-b border-border pb-3 last:border-0 last:pb-0">
                    <p className="text-sm font-medium text-foreground">{viec}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{ketQua}</p>
                  </div>
                ))}
              </div>
            </The>
            <The>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Vận hành nội bộ thường đi cùng bài toán đơn hàng và doanh thu: cùng một tài khoản,
                cùng một nguồn số liệu.
              </p>
              <Link href="/don-hang-logistics" className="mt-3 inline-flex text-sm font-semibold text-primary">
                Xem nền tảng đơn hàng & vận chuyển →
              </Link>
            </The>
          </div>
        </div>
      </Phan>

      <Phan className="py-16">
        <Nhan>Phạm vi & thời gian</Nhan>
        <TieuDe className="max-w-2xl">Làm từng lớp, lớp nào cũng dùng được ngay.</TieuDe>
        <div className="mt-8 overflow-hidden rounded-2xl border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-card/60 text-xs tracking-wide text-muted-foreground uppercase">
              <tr>
                <th className="px-4 py-3 sm:px-5">Giai đoạn</th>
                <th className="px-4 py-3 sm:px-5">Nội dung</th>
                <th className="px-4 py-3 sm:px-5">Thời gian</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["1 · Hồ sơ", "Hồ sơ pháp lý, hợp đồng, nhắc hạn, phân quyền, nhật ký", "4 – 6 tuần"],
                ["2 · Quy trình", "Đơn từ, luồng duyệt, sổ tay quy trình, bàn giao", "4 – 6 tuần"],
                ["3 · AI", "Kho tài liệu có phân quyền, trợ lý trả lời có trích dẫn, nhật ký và công tắc", "4 – 6 tuần"],
              ].map(([gd, noiDung, tg], i) => (
                <tr key={gd} className={i % 2 ? "bg-card/40" : "bg-card/20"}>
                  <th scope="row" className="px-4 py-3.5 align-top text-xs font-semibold text-foreground sm:px-5">
                    {gd}
                  </th>
                  <td className="px-4 py-3.5 align-top leading-relaxed text-muted-foreground sm:px-5">{noiDung}</td>
                  <td className="px-4 py-3.5 align-top whitespace-nowrap text-muted-foreground sm:px-5">{tg}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Có thể dừng ở giai đoạn 1 nếu chỉ cần quản lý hồ sơ và hạn. Không bắt buộc phải làm AI ngay.
        </p>
      </Phan>

      <Phan id="chan-doan" className="py-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-start">
          <div>
            <Nhan>Bắt đầu</Nhan>
            <TieuDe className="max-w-lg">Kể cho chúng tôi việc gì chỉ một người trong công ty làm được.</TieuDe>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Đó thường là chỗ bắt đầu đúng nhất. Trong 1 ngày làm việc, bạn nhận được nhận xét ngắn:
              việc nào nên đưa vào hệ thống trước, việc nào để nguyên.
            </p>
          </div>
          <ChanDoanForm dichVu="van-hanh-ai" tieuDe="Chẩn đoán vận hành nội bộ & AI" />
        </div>
      </Phan>

      <Phan className="py-16">
        <Nhan>Câu hỏi thường gặp</Nhan>
        <div className="mt-6 divide-y divide-border rounded-2xl border border-border">
          {FAQ.map((f) => (
            <details key={f.q} className="group px-5 py-4 sm:px-6">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-sm font-medium text-foreground">
                {f.q}
                <span aria-hidden className="mt-0.5 text-primary transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </Phan>
    </>
  );
}
