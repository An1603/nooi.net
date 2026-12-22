import type { Metadata } from "next";
import Link from "next/link";
import ChanDoanForm from "@/components/tech/ChanDoanForm";
import { DanhSach, Nhan, Nut, Phan, The, TieuDe } from "@/components/tech/TechUI";

export const metadata: Metadata = {
  title: "Nền tảng lên đơn & kết nối vận chuyển, đối soát COD",
  description:
    "Tạo đơn một chỗ, đẩy sang GHN/J&T, in vận đơn hàng loạt, đồng bộ trạng thái và đối soát tiền thu hộ COD đến từng cửa hàng.",
  alternates: { canonical: "/don-hang-logistics" },
};

const DAU_HIEU = [
  "Đơn nằm ở Zalo, Facebook, Excel và một cuốn sổ — không ai biết đơn nào đã đi",
  "Mỗi sáng dán tay từng đơn sang trang của hãng vận chuyển để in phiếu",
  "Đối soát COD cuối tháng lệch vài triệu, kế toán phải dò từng dòng bảng kê",
  "Khách hỏi \"đơn tôi đâu\" và nhân viên phải mở ba cửa sổ mới trả lời được",
  "Hàng hoàn về kho nhưng không ai đối chiếu với đơn, mất cả hàng lẫn tiền",
  "Cửa hàng nợ tiền ship chồng chất, không biết ai nợ bao nhiêu",
];

const TINH_NANG = [
  {
    nhom: "Vào đơn",
    y: [
      "Tạo tay, nhập Excel, hoặc nhận qua API từ sàn/kênh bán",
      "Một đơn chỉ tồn tại một lần: mã đơn theo nguồn, chống tạo trùng khi mạng chập chờn",
      "Kiểm tra trước khi gửi: địa chỉ thiếu, số điện thoại sai, quá cân, ngoài vùng phục vụ",
      "Tách – gộp đơn, đơn nhiều kiện, đơn thay thế",
    ],
  },
  {
    nhom: "Nối hãng vận chuyển",
    y: [
      "Kết nối GHN, J&T; thêm hãng khác theo nhu cầu (GHTK, Viettel Post, bưu điện)",
      "Chọn hãng theo quy tắc: vùng, cân nặng, giá, tỉ lệ giao thành công",
      "In vận đơn hàng loạt theo khổ giấy, in lại khi hỏng",
      "Đồng bộ trạng thái hai chiều: hệ thống và hãng luôn khớp",
    ],
  },
  {
    nhom: "Đối soát COD",
    y: [
      "Nhập bảng kê hãng (Excel hoặc API), hệ thống tự so với đơn của mình",
      "Phân loại chênh lệch: thiếu đơn, sai phí, hàng hoàn chưa nhập, tiền về chậm",
      "Mỗi chênh lệch là một dòng có người chịu trách nhiệm và trạng thái xử lý",
      "Sổ đối soát chỉ thêm, không sửa — kiểm tra lại được sau nhiều tháng",
    ],
  },
  {
    nhom: "Công nợ & giá",
    y: [
      "Hai lớp giá: giá hãng và giá bán cho từng cửa hàng",
      "Hạn mức tín dụng, công nợ, sao kê theo kỳ cho từng cửa hàng",
      "Lãi gộp theo cửa hàng, theo tuyến, theo hãng vận chuyển",
      "Chặn cửa hàng vượt hạn mức nếu bạn muốn",
    ],
  },
  {
    nhom: "Khách nhận hàng",
    y: [
      "Trang tra cứu công khai theo mã đơn — không cần đăng nhập",
      "Thông báo Zalo ZNS hoặc SMS ở các mốc: đã lấy hàng, đang giao, giao thành công, hoàn",
      "Cho khách đổi địa chỉ/số điện thoại trong thời gian còn kịp",
      "Ghi nhận lý do hoàn để biết hoàn vì đâu, không chỉ biết hoàn bao nhiêu",
    ],
  },
  {
    nhom: "Vận hành & phân quyền",
    y: [
      "Bốn vai trò: quản trị, điều phối, cửa hàng, kế toán — quyền tách bạch",
      "Nhật ký thao tác: ai sửa đơn, sửa gì, lúc nào",
      "Báo cáo ngày/tuần gửi tự động cho người phụ trách",
      "Chạy trên web và cài lên điện thoại như ứng dụng (PWA), không cần chờ duyệt store",
    ],
  },
];

const KET_QUA = [
  ["Dán đơn sang hãng vận chuyển", "Không còn: đơn đi thẳng từ hệ thống sang hãng"],
  ["Đối soát COD cuối tháng", "Chênh lệch hiện ra theo từng đơn, kèm loại nguyên nhân"],
  ["Khách hỏi đơn ở đâu", "Gửi link tra cứu, hoặc khách tự tra"],
  ["Hàng hoàn", "Mỗi kiện hoàn gắn với đơn gốc, có người nhận và người kiểm"],
  ["Công nợ cửa hàng", "Sao kê theo kỳ, chặn hạn mức nếu cần"],
];

const FAQ = [
  {
    q: "Đang dùng phần mềm của hãng vận chuyển, có thay được không?",
    a: "Không cần thay. Hệ thống đứng giữa: nhận đơn từ nơi bạn đang bán, đẩy sang hãng, và giữ một sổ đối soát độc lập. Cái bạn có thêm là chỗ nhìn thấy toàn bộ, không phải chỗ thay thế.",
  },
  {
    q: "Có bắt buộc dùng một hãng duy nhất không?",
    a: "Không. Chạy nhiều hãng cùng lúc, mỗi hãng một bảng giá và một luồng đối soát riêng. Quy tắc chọn hãng có thể đổi bất cứ lúc nào.",
  },
  {
    q: "Đối soát có xử lý được bảng kê Excel hãng gửi không?",
    a: "Có. Phần lớn hãng vẫn gửi bảng kê dạng Excel hoặc PDF; hệ thống nhận Excel trực tiếp, còn PDF thì nhập theo mẫu cột cố định. Nếu hãng có API bảng kê thì tự động hoàn toàn.",
  },
  {
    q: "Mất bao lâu để chạy?",
    a: "Theo mô hình đã báo giá cho một đối tác: giai đoạn 1 (web + PWA: đơn hàng, tích hợp hãng, đối soát COD) khoảng 9 tuần; giai đoạn 2 (app iOS/Android) khoảng 5 tuần nữa. Tổng 14 tuần cho cả hai.",
  },
  {
    q: "Dữ liệu đơn hàng cũ có nhập sang được không?",
    a: "Được. Nhập đơn đang mở và đơn trong 3–6 tháng gần nhất để đối soát; đơn cũ hơn lưu thành tệp tra cứu, không cần đưa vào hệ thống đang chạy.",
  },
];

export default function DonHangLogistics() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a0a2e] via-[#1e2340] to-[#1a0a2e]" />
        <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-[90px]" />

        <Phan className="relative py-14 sm:py-20">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3.5 py-1.5 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Đơn hàng · Vận chuyển · Đối soát COD
          </p>

          <TieuDe as="h1" className="max-w-3xl">
            Đơn vào một chỗ, tiền về đúng người — không còn tháng nào phải dò bảng kê.
          </TieuDe>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Hệ thống trung gian nhận đơn từ mọi kênh bạn đang bán, đẩy sang hãng vận chuyển, đồng bộ
            trạng thái và đối soát tiền thu hộ đến từng đơn. Cửa hàng thấy công nợ của mình, kế toán
            thấy chênh lệch kèm nguyên nhân, khách thấy đơn đang ở đâu.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Nut href="#chan-doan">Nhận chẩn đoán miễn phí</Nut>
            <Nut href="/van-hanh-ai" kieu="vien">
              Xem phần vận hành nội bộ
            </Nut>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              ["Tạo đơn", "Không trùng, không sót"],
              ["Trạng thái", "Đồng bộ hai chiều"],
              ["Đối soát", "Từng đơn, từng loại lỗi"],
              ["Tra cứu", "Khách tự tra, không cần đăng nhập"],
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
        <TieuDe className="max-w-2xl">Sáu chỗ rò rỉ tiền mà chỉ người làm vận hành mới thấy.</TieuDe>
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
        <TieuDe className="max-w-2xl">Sáu khối, mỗi khối trả lời một câu hỏi bạn đang hỏi mỗi ngày.</TieuDe>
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
            <TieuDe as="h3">Vì sao sổ đối soát ở đây kiểm tra lại được sau nhiều tháng</TieuDe>
            <div className="mt-4">
              <DanhSach
                items={[
                  "Mỗi lần tạo đơn có một khoá duy nhất theo nguồn — gửi lại hay mạng chập chờn cũng không sinh đơn thứ hai",
                  "Trạng thái từ hãng đi vào qua webhook có chữ ký, và được đối chiếu thêm bằng lượt hỏi lại định kỳ",
                  "Sổ đối soát chỉ ghi thêm: không sửa, không xoá dòng đã ghi",
                  "Chênh lệch được phân loại theo nguyên nhân, mỗi loại có người phụ trách xử lý",
                  "Vì vậy câu hỏi \"tháng 3 lệch ở đâu\" có câu trả lời, kể cả khi người làm tháng 3 đã nghỉ",
                ]}
              />
            </div>
          </The>

          <div className="space-y-4">
            <The>
              <Nhan>Kết quả</Nhan>
              <TieuDe as="h3">Đo được bằng việc bạn đang làm</TieuDe>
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
                Đơn hàng và hoa hồng đại lý thường đi cùng nhau: một đơn vừa cần đẩy sang hãng, vừa
                cần gắn người giới thiệu.
              </p>
              <Link href="/ban-hang-dai-ly" className="mt-3 inline-flex text-sm font-semibold text-primary">
                Xem hệ thống bán hàng & đại lý →
              </Link>
            </The>
          </div>
        </div>
      </Phan>

      <Phan className="py-16">
        <Nhan>Phạm vi & thời gian</Nhan>
        <TieuDe className="max-w-2xl">Mốc bàn giao rõ, mỗi tuần có bản chạy để bạn kiểm tra.</TieuDe>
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
                ["1 · Nền tảng", "Đơn hàng, Excel, in vận đơn, phân quyền", "3 – 5 tuần"],
                ["1 · Tích hợp", "GHN, J&T, đối soát COD, cổng quản trị, PWA, kiểm thử", "6 – 9 tuần"],
                ["2 · Di động", "App iOS/Android một mã nguồn: quét mã, chạy khi mạng yếu, thông báo", "4 – 5 tuần"],
              ].map(([gd, noiDung, tg], i) => (
                <tr key={gd + noiDung} className={i % 2 ? "bg-card/40" : "bg-card/20"}>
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
          Bàn giao trọn mã nguồn, cơ sở dữ liệu và tài liệu kỹ thuật; bảo hành 90 ngày sau bàn giao.
        </p>
      </Phan>

      <Phan id="chan-doan" className="py-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-start">
          <div>
            <Nhan>Bắt đầu</Nhan>
            <TieuDe className="max-w-lg">Cho chúng tôi xem một bảng kê COD bạn vừa đối soát.</TieuDe>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Chúng tôi sẽ chỉ ra chỗ nào hệ thống có thể tự phát hiện thay vì để người dò, và mức
              chênh lệch nào đang âm thầm mất đi mỗi tháng.
            </p>
          </div>
          <ChanDoanForm dichVu="don-hang-logistics" tieuDe="Chẩn đoán đơn hàng & đối soát COD" />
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
