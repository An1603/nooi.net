import Link from "next/link";
import ChanDoanForm from "@/components/tech/ChanDoanForm";
import { DanhSach, Nhan, Nut, Phan, The, TieuDe } from "@/components/tech/TechUI";

const DICH_VU = [
  {
    href: "/ban-hang-dai-ly",
    ten: "Hệ thống bán hàng & chính sách đại lý",
    moTaNgan: "Ai bán được gì, ai giới thiệu ai, mỗi người hưởng bao nhiêu — theo chính sách có phiên bản.",
  },
  {
    href: "/don-hang-logistics",
    ten: "Nền tảng lên đơn & nối vận chuyển",
    moTaNgan: "Đơn vào một chỗ, đẩy sang hãng vận chuyển, đối soát tiền thu hộ tới từng cửa hàng.",
  },
  {
    href: "/van-hanh-ai",
    ten: "Vận hành nội bộ – hành chính – pháp lý, có AI",
    moTaNgan: "Quy trình, hồ sơ, hợp đồng có người chịu trách nhiệm và hạn chót; trợ lý AI trả lời có trích dẫn.",
  },
];

const DAU_HIEU = [
  "Mỗi sáng mất 1–2 tiếng dán đơn từ Zalo sang Excel rồi sang phần mềm vận chuyển",
  "Cuối tháng đối soát COD lệch vài triệu, không biết lệch ở đơn nào",
  "Hoa hồng đại lý tính tay, có người khiếu nại, mất niềm tin cả tuyến",
  "Nhân viên nghỉ là quy trình đi theo, người mới mất cả tháng để làm quen",
  "Hợp đồng, giấy phép, bảo hiểm hết hạn mà không ai nhớ",
  "Dùng nhiều phần mềm rời nhau, số liệu mỗi nơi một kiểu, không lên được báo cáo lãi lỗ",
];

const QUY_TRINH = [
  {
    buoc: "1",
    ten: "Chẩn đoán",
    moTa:
      "60 phút trao đổi, xem dữ liệu thật đang dùng. Kết quả: một bản nhận xét ngắn — chỗ nào đang rò rỉ thời gian, chỗ nào chưa cần sửa. Miễn phí, không ràng buộc.",
  },
  {
    buoc: "2",
    ten: "Đặc tả & báo giá",
    moTa:
      "Phạm vi, mốc bàn giao, chi phí và những gì không làm — viết thành văn bản trước khi bắt đầu. Không phát sinh ngoài phạm vi nếu không có xác nhận.",
  },
  {
    buoc: "3",
    ten: "Bản chạy mỗi tuần",
    moTa:
      "Mỗi tuần có bản chạy trên dữ liệu mẫu của chính bạn. Bạn thấy tiến độ bằng sản phẩm, không bằng báo cáo.",
  },
  {
    buoc: "4",
    ten: "Nghiệm thu & bàn giao",
    moTa:
      "Bàn giao mã nguồn, cơ sở dữ liệu, tài liệu kỹ thuật và tài khoản máy chủ. Khách hàng sở hữu toàn bộ, không bị khoá vào nhà cung cấp.",
  },
  {
    buoc: "5",
    ten: "Đồng hành",
    moTa:
      "Bảo hành 90 ngày, đào tạo đội vận hành, và các gói bảo trì theo tháng nếu cần người trực cùng hệ thống.",
  },
];

const DA_XAY = [
  {
    ten: "nooi.net",
    moTa:
      "Nền tảng giáo dục trải nghiệm: hồ sơ công khai, kho tri thức, nhật ký thân–tâm–hành, trợ lý AI giọng nói, PWA cài trên điện thoại.",
    trangThai: "Đang vận hành",
    link: "https://nooi.net",
  },
  {
    ten: "eKid",
    moTa:
      "Phân hệ riêng cho con: đăng nhập riêng, bài học, tiến độ, giọng đọc — tách khỏi tài khoản người lớn nhưng cùng một hệ thống.",
    trangThai: "Đang vận hành",
    link: "https://ekid.nooi.net",
  },
  {
    ten: "gis.nooi.net",
    moTa:
      "Bản đồ số nội bộ và cho đối tác: lớp dữ liệu, kho theo người dùng, cổng đăng nhập riêng.",
    trangThai: "Đang vận hành",
    link: "https://gis.nooi.net",
  },
  {
    ten: "opc.nooi.net",
    moTa:
      "Trung tâm vận hành: lead, hoạt động, ticket, cửa hàng công khai và luồng đặt mua.",
    trangThai: "Đang vận hành",
    link: "https://opc.nooi.net",
  },
  {
    ten: "Nền tảng vận hành đơn hàng",
    moTa:
      "Cửa hàng đẩy đơn lên, hệ thống đẩy sang hãng vận chuyển, thu hộ COD và đối soát tiền về từng cửa hàng. Web + PWA, sau đó là app hai nền tảng.",
    trangThai: "Đang chào đối tác",
    link: null,
  },
];

const CONG_NGHE = [
  ["Giao diện & ứng dụng", "Next.js 15, React 19, Tailwind; PWA cài được trên điện thoại; app iOS/Android dùng chung một mã nguồn khi cần"],
  ["Dữ liệu", "PostgreSQL (Supabase), phân quyền theo vai trò ở tầng dữ liệu, sao lưu định kỳ"],
  ["Tích hợp", "API hãng vận chuyển, Zalo ZNS, SMS, email, webhook có chữ ký, cổng thanh toán"],
  ["Trí tuệ nhân tạo", "Trợ lý tra cứu trên tài liệu nội bộ có trích dẫn; phân loại và soạn nháp có người duyệt; chạy trên mô hình trong nước hoặc quốc tế tuỳ mức bảo mật"],
  ["Hạ tầng", "Máy chủ Linux, tên miền riêng, HTTPS, giám sát dịch vụ, triển khai không gián đoạn"],
  ["Bàn giao", "Mã nguồn, cơ sở dữ liệu, tài liệu kỹ thuật, tài khoản máy chủ — tất cả thuộc về khách hàng"],
];

const FAQ = [
  {
    q: "Chi phí một dự án thường bao nhiêu?",
    a: "Một hệ thống vận hành vừa (bán hàng, đơn hàng hoặc vận hành nội bộ) thường nằm trong khoảng 150–300 triệu đồng cho giai đoạn chạy được, tuỳ số phân hệ và số tích hợp. Bản nhỏ hơn có thể từ 80 triệu. Con số chính xác chỉ có sau bước chẩn đoán, và được ghi thành mốc bàn giao cụ thể.",
  },
  {
    q: "Bao lâu thì có bản dùng được?",
    a: "Bản chạy nội bộ thường có sau 3–5 tuần; bản dùng được cho đội vận hành sau 6–9 tuần với một phân hệ. Dự án nhiều phân hệ chia giai đoạn, mỗi giai đoạn có mốc nghiệm thu riêng.",
  },
  {
    q: "Sau khi bàn giao, chúng tôi có bị phụ thuộc vào NOOI không?",
    a: "Không. Mã nguồn, cơ sở dữ liệu, tài liệu và tài khoản máy chủ đều bàn giao. Bạn có thể thuê đội khác tiếp tục. Chúng tôi giữ khách bằng chất lượng và tốc độ, không bằng cách giữ dữ liệu.",
  },
  {
    q: "AI có tự gửi thư, tự duyệt, tự chi tiền không?",
    a: "Không. AI đọc, tóm tắt, soạn nháp và gợi ý; người duyệt trước khi bất cứ thứ gì ra ngoài hoặc động vào tiền. Mọi thao tác của AI đều ghi nhật ký và có công tắc tắt.",
  },
  {
    q: "Dữ liệu của chúng tôi lưu ở đâu?",
    a: "Mặc định trên máy chủ do bạn kiểm soát hoặc thuê riêng cho bạn, sao lưu định kỳ. Với dữ liệu nhạy cảm, có phương án chạy mô hình AI nội bộ để dữ liệu không rời khỏi hệ thống.",
  },
  {
    q: "Có làm với doanh nghiệp ngoài Việt Nam không?",
    a: "Có, miễn là làm việc được theo giờ Việt Nam hoặc có người đầu cầu. Chúng tôi đang mở rộng cho các đơn vị có vận hành tại Việt Nam và muốn số hoá theo chuẩn rõ ràng.",
  },
];

export default function TechHome() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a0a2e] via-[#231440] to-[#1a0a2e]" />
        <div className="absolute -top-24 -left-16 h-72 w-72 rounded-full bg-amber-500/10 blur-[90px]" />
        <div className="absolute -right-20 top-10 h-80 w-80 rounded-full bg-violet-600/10 blur-[100px]" />

        <Phan className="relative py-16 sm:py-24">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3.5 py-1.5 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Mảng công nghệ của hệ sinh thái NOOI
          </p>

          <TieuDe as="h1" className="max-w-3xl">
            Phần mềm vận hành cho doanh nghiệp đang lớn nhanh hơn quy trình của mình.
          </TieuDe>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Chúng tôi xây hệ thống bán hàng, đại lý, đơn hàng – vận chuyển và vận hành nội bộ có AI.
            Trước khi viết dòng mã nào, chúng tôi ngồi với bạn một giờ để tìm ra chỗ đang rò rỉ thời
            gian và tiền. Sau đó là những tuần có bản chạy thật — không phải báo cáo tiến độ.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Nut href="#chan-doan">Nhận chẩn đoán miễn phí</Nut>
            <Nut href="#dich-vu" kieu="vien">
              Xem ba nhóm dịch vụ
            </Nut>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              ["Mã nguồn", "Bàn giao, thuộc về bạn"],
              ["Nhịp độ", "Bản chạy mỗi tuần"],
              ["Tài khoản", "Một NOOI cho toàn hệ sinh thái"],
              ["Múi giờ", "Làm việc giờ Việt Nam"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl border border-border bg-card/40 px-4 py-3">
                <dt className="text-[11px] tracking-[0.12em] text-muted-foreground uppercase">{k}</dt>
                <dd className="mt-1 text-sm font-medium text-foreground">{v}</dd>
              </div>
            ))}
          </dl>
        </Phan>
      </section>

      {/* ── NOOI Tech là gì ── */}
      <Phan id="gioi-thieu" className="py-16 sm:py-20">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div>
            <Nhan>NOOI Tech là gì</Nhan>
            <TieuDe className="max-w-lg">
              Trung tâm công nghệ của một hệ sinh thái đang chạy thật, không phải xưởng gia công thuần.
            </TieuDe>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              NOOI Tech là mảng công nghệ trong hệ sinh thái NOOI — nơi đang vận hành nooi.net, eKid,
              bản đồ số GIS và trung tâm vận hành OPC. Chúng tôi xây phần mềm cho chính mình trước,
              rồi mới nhận làm cho đối tác. Vì vậy mỗi hệ thống bàn giao đều là thứ đã phải chạy qua
              người dùng thật, dữ liệu thật, lỗi thật.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Ba cách làm cùng nhau: <span className="text-foreground">gia công theo hợp đồng</span>,{" "}
              <span className="text-foreground">đồng hành đầu tư</span> và{" "}
              <span className="text-foreground">hợp tác khai thác</span>.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Nut href="/dich-vu">Xem dịch vụ & sản phẩm</Nut>
              <Nut href="#quy-trinh" kieu="vien">
                Cách chúng tôi làm việc
              </Nut>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <The>
              <p className="text-sm font-semibold text-foreground">Đã vận hành thật</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Bốn hệ thống đang chạy với người dùng thật, không phải bản demo dựng để chào hàng.
              </p>
            </The>
            <The>
              <p className="text-sm font-semibold text-foreground">Đội xây trực tiếp</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Nói chuyện với người viết mã, không qua khâu bán hàng hay điều phối dự án.
              </p>
            </The>
            <The>
              <p className="text-sm font-semibold text-foreground">Bàn giao để tự chủ</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Mã nguồn, dữ liệu, tài liệu, máy chủ — bàn giao hết. Không khoá bằng hợp đồng độc quyền.
              </p>
            </The>
            <The>
              <p className="text-sm font-semibold text-foreground">Cùng một tài khoản</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Các hệ thống trong hệ sinh thái dùng chung một tài khoản NOOI, khác nội dung và đường dẫn.
              </p>
            </The>
          </div>
        </div>
      </Phan>

      {/* ── Dịch vụ – Sản phẩm (tóm tắt, chi tiết ở /dich-vu) ── */}
      <Phan id="dich-vu" className="py-16 sm:py-20">
        <Nhan>Dịch vụ – Sản phẩm</Nhan>
        <TieuDe className="max-w-2xl">
          Ba dạng phần mềm NOOI Tech chuyên gia công, đầu tư hoặc hợp tác khai thác.
        </TieuDe>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Mỗi dạng đều có hệ thống chạy được. Chi tiết phạm vi, thời gian và cách hợp tác nằm ở trang
          Dịch vụ – Sản phẩm.
        </p>

        <ul className="mt-8 divide-y divide-border rounded-2xl border border-border">
          {DICH_VU.map((d, i) => (
            <li key={d.href}>
              <Link
                href={d.href}
                className="flex flex-col gap-1 px-5 py-4 transition-colors hover:bg-card/40 sm:flex-row sm:items-center sm:gap-4 sm:px-6"
              >
                <span className="font-mono text-xs text-primary">0{i + 1}</span>
                <span className="text-sm font-semibold text-foreground sm:w-72 sm:shrink-0">{d.ten}</span>
                <span className="text-sm leading-relaxed text-muted-foreground">{d.moTaNgan}</span>
                <span aria-hidden className="ml-auto hidden text-primary sm:block">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-3">
          <Nut href="/dich-vu">Xem tất cả dịch vụ & sản phẩm</Nut>
          <Nut href="/dich-vu#hinh-thuc" kieu="vien">
            Ba hình thức hợp tác
          </Nut>
        </div>
      </Phan>

      {/* ── Dấu hiệu ── */}
      <Phan className="py-16 sm:py-20">
        <div className="rounded-2xl border border-border bg-card/40 p-6 sm:p-10">
          <Nhan>Dấu hiệu</Nhan>
          <TieuDe className="max-w-2xl">Nếu bạn thấy mình trong danh sách này, chúng ta nên nói chuyện.</TieuDe>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {DAU_HIEU.map((x) => (
              <li
                key={x}
                className="flex gap-3 rounded-xl border border-border bg-background/40 px-4 py-3 text-sm leading-relaxed text-muted-foreground"
              >
                <span aria-hidden className="mt-0.5 text-primary">
                  ✕
                </span>
                <span>{x}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">
            Không thấy mình ở đây? Vẫn gửi câu hỏi — chẩn đoán miễn phí, kể cả khi kết luận là bạn
            chưa cần phần mềm mới.
          </p>
        </div>
      </Phan>

      {/* ── Quy trình ── */}
      <Phan id="quy-trinh" className="py-16 sm:py-20">
        <Nhan>Cách làm việc</Nhan>
        <TieuDe className="max-w-2xl">Năm bước, không có bước nào là “chờ đợi”.</TieuDe>

        <ol className="mt-8 space-y-4">
          {QUY_TRINH.map((b) => (
            <li key={b.buoc}>
              <The className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/40 text-sm font-semibold text-primary">
                  {b.buoc}
                </span>
                <div>
                  <p className="text-base font-semibold text-foreground">{b.ten}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{b.moTa}</p>
                </div>
              </The>
            </li>
          ))}
        </ol>
      </Phan>

      {/* ── Đã xây ── */}
      <Phan id="da-xay" className="py-16 sm:py-20">
        <Nhan>Đã và đang xây</Nhan>
        <TieuDe className="max-w-2xl">Sản phẩm thật, chạy thật — xem được ngay, không cần tin lời.</TieuDe>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Chúng tôi không nêu số khách hàng hay số năm kinh nghiệm. Chúng tôi đưa đường dẫn. Cái nào
          đang chạy thì bạn tự mở được; cái nào chưa phát hành thì ghi rõ.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DA_XAY.map((s) => (
            <The key={s.ten} className="flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-semibold text-foreground">{s.ten}</h3>
                  <span className="shrink-0 rounded-full border border-border px-2.5 py-0.5 text-[11px] text-muted-foreground">
                    {s.trangThai}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{s.moTa}</p>
              </div>
              {s.link && (
                <a
                  href={s.link}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:gap-2.5"
                >
                  Mở thử <span aria-hidden>↗</span>
                </a>
              )}
            </The>
          ))}
        </div>
      </Phan>

      {/* ── Công nghệ ── */}
      <Phan className="py-16 sm:py-20">
        <Nhan>Nền tảng kỹ thuật</Nhan>
        <TieuDe className="max-w-2xl">Chọn công nghệ đủ phổ biến để người khác tiếp quản được.</TieuDe>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Không dùng công nghệ lạ để khoá khách. Mọi thứ dưới đây là thứ một lập trình viên mới có thể
          đọc hiểu trong tuần đầu.
        </p>

        <div className="mt-8 overflow-hidden rounded-2xl border border-border">
          <table className="w-full text-left text-sm">
            <tbody>
              {CONG_NGHE.map(([nhom, noiDung], i) => (
                <tr key={nhom} className={i % 2 ? "bg-card/40" : "bg-card/20"}>
                  <th scope="row" className="w-40 px-4 py-3.5 align-top text-xs font-semibold tracking-wide text-foreground sm:w-52 sm:px-5">
                    {nhom}
                  </th>
                  <td className="px-4 py-3.5 align-top leading-relaxed text-muted-foreground sm:px-5">
                    {noiDung}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Phan>

      {/* ── Form chẩn đoán ── */}
      <Phan id="chan-doan" className="py-16 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-start">
          <div>
            <Nhan>Bắt đầu</Nhan>
            <TieuDe className="max-w-lg">Một giờ ngồi cùng nhau, trước khi nói đến giá.</TieuDe>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Chúng tôi không gửi báo giá trước khi hiểu việc. Buổi chẩn đoán miễn phí: xem quy trình
              đang chạy, chỉ ra chỗ rò rỉ, và nói thẳng cái gì nên làm trước — kể cả khi câu trả lời là
              “chưa cần thuê ai”.
            </p>
            <div className="mt-6">
              <DanhSach
                items={[
                  "Không cần chuẩn bị tài liệu gì; mang theo thứ bạn đang dùng là đủ",
                  "Làm việc trực tiếp với người sẽ xây hệ thống, không qua khâu bán hàng",
                  "Thông tin của bạn không vào danh sách quảng cáo, không chia cho bên thứ ba",
                ]}
              />
            </div>
          </div>

          <ChanDoanForm dichVu="tong" />
        </div>
      </Phan>

      {/* ── FAQ ── */}
      <Phan className="py-16 sm:py-20">
        <Nhan>Câu hỏi thường gặp</Nhan>
        <TieuDe className="max-w-2xl">Những điều khách hỏi trước khi ký.</TieuDe>

        <div className="mt-8 divide-y divide-border rounded-2xl border border-border">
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

      {/* ── CTA cuối ── */}
      <Phan className="pb-20">
        <div className="rounded-2xl border border-primary/30 bg-gradient-to-br from-card to-background p-6 text-center sm:p-10">
          <TieuDe className="mx-auto max-w-2xl">
            Nếu hệ thống hiện tại đang bắt bạn làm việc cho nó, hãy để chúng tôi đổi chiều.
          </TieuDe>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Gửi một câu mô tả việc đang mất thời gian nhất. Chúng tôi trả lời bằng người thật.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Nut href="#chan-doan">Nhận chẩn đoán miễn phí</Nut>
            <Nut href="mailto:hi@nooi.net" kieu="vien">
              hi@nooi.net
            </Nut>
          </div>
        </div>
      </Phan>
    </>
  );
}
