import type { Metadata } from "next";
import Link from "next/link";
import ChanDoanForm from "@/components/tech/ChanDoanForm";
import { DanhSach, Nhan, Nut, Phan, The, TieuDe } from "@/components/tech/TechUI";

export const metadata: Metadata = {
  title: "Hệ thống bán hàng & chính sách đại lý – CTV – affiliate",
  description:
    "Phần mềm quản lý hệ thống bán hàng nhiều tầng: cây đại lý – cộng tác viên, chính sách hoa hồng có phiên bản, sổ thu nhập từng người, đối soát chi trả theo kỳ.",
  alternates: { canonical: "/ban-hang-dai-ly" },
};

const DAU_HIEU = [
  "Bảng tính hoa hồng mỗi tháng một bản, bản nào cũng có người sửa tay",
  "Đại lý hỏi \"tháng này tôi được bao nhiêu\" và phải mất nửa ngày mới trả lời được",
  "Có người giới thiệu khách nhưng đơn không gắn được với người giới thiệu",
  "Đổi chính sách hoa hồng giữa năm, tháng trước bị tính lại theo chính sách mới",
  "Cộng tác viên tự giới thiệu chính mình hoặc trùng số điện thoại để ăn hai lần",
  "Không biết tuyến nào thật sự sinh lời, chỉ biết tổng doanh thu",
];

const TINH_NANG = [
  {
    nhom: "Cây đại lý",
    y: [
      "Đại lý, cộng tác viên, người giới thiệu — nhiều tầng, có giới hạn độ sâu tuỳ chính sách",
      "Mỗi người có mã giới thiệu riêng, link riêng, mã QR riêng",
      "Xem được ai do mình giới thiệu, ai do tuyến dưới mình giới thiệu",
      "Chuyển tuyến, đổi người quản lý khi có thay đổi nhân sự — có ghi nhật ký",
    ],
  },
  {
    nhom: "Chính sách & hoa hồng",
    y: [
      "Chính sách là một phiên bản có ngày hiệu lực: đổi chính sách mới không làm sai lịch sử",
      "Nhiều kiểu: phần trăm doanh thu, tiền cố định mỗi đơn, thưởng mốc, thưởng tuyến dưới",
      "Điều kiện áp dụng rõ ràng: theo sản phẩm, nhóm sản phẩm, thời gian, cấp bậc",
      "Mọi thay đổi chính sách đều ghi người sửa, giờ sửa, nội dung trước – sau",
    ],
  },
  {
    nhom: "Sổ thu nhập",
    y: [
      "Sổ cái từng người: mỗi dòng là một khoản phát sinh, có nguồn gốc từ đơn nào",
      "Số dư luôn tính lại được từ sổ — không sửa tay, không có số \"treo\"",
      "Đại lý tự xem thu nhập, trạng thái chi trả, lịch sử nhận tiền",
      "Xuất bảng chi trả theo kỳ cho kế toán, đối chiếu được từng dòng",
    ],
  },
  {
    nhom: "Đơn hàng & gắn người giới thiệu",
    y: [
      "Đơn tạo ở quầy, qua link giới thiệu, qua trang bán hàng hoặc nhập từ Excel",
      "Gắn đúng người giới thiệu theo quy tắc đã định (lần chạm đầu, lần chạm cuối, mã nhập tay)",
      "Chặn tự giới thiệu: trùng số điện thoại, trùng thiết bị, trùng tài khoản nhận tiền",
      "Đơn huỷ, đơn hoàn: hoa hồng tự đảo theo đúng chính sách, không cần nhớ",
    ],
  },
  {
    nhom: "Cấp bậc & thăng hạng",
    y: [
      "Điều kiện thăng hạng theo doanh số, số khách, số tuyến — tự tính theo kỳ",
      "Lên hạng thì chính sách mới áp từ ngày hiệu lực, không hồi tố",
      "Bảng xếp hạng nội bộ để tuyến tự thấy mình đang ở đâu",
    ],
  },
  {
    nhom: "Báo cáo & cảnh báo",
    y: [
      "Lãi gộp theo tuyến, theo sản phẩm, theo khu vực — không chỉ tổng doanh thu",
      "Cảnh báo bất thường: đơn dồn một người, hoa hồng tăng đột biến, tuyến không phát sinh",
      "Báo cáo gửi tự động cho từng cấp theo lịch",
    ],
  },
];

const KET_QUA = [
  ["Trả lời \"tháng này tôi được bao nhiêu\"", "Đại lý tự tra trong 30 giây, không cần gọi kế toán"],
  ["Chốt bảng hoa hồng cuối tháng", "Từ vài ngày còn vài chục phút, vì số đã đúng từ lúc phát sinh"],
  ["Đổi chính sách giữa năm", "Chính sách mới có ngày hiệu lực; số cũ giữ nguyên"],
  ["Tranh cãi về người giới thiệu", "Có quy tắc ghi trước và nhật ký từng lần gắn"],
  ["Biết tuyến nào sinh lời", "Báo cáo lãi gộp theo tuyến thay vì chỉ doanh thu"],
];

const FAQ = [
  {
    q: "Hệ thống có giới hạn số tầng đại lý không?",
    a: "Không giới hạn về kỹ thuật. Trên thực tế chúng tôi khuyên đặt giới hạn 3–5 tầng, vì từ tầng thứ 6 trở đi chi phí quản lý và rủi ro pháp lý tăng nhanh hơn giá trị mang lại.",
  },
  {
    q: "Có phải mô hình đa cấp không?",
    a: "Không. Hệ thống này dùng cho đại lý phân phối, cộng tác viên bán hàng và tiếp thị liên kết — hoa hồng gắn với đơn hàng thật đã thanh toán. Chúng tôi không xây hệ thống thu tiền để vào tuyến.",
  },
  {
    q: "Chúng tôi đang có dữ liệu trong Excel, có chuyển sang được không?",
    a: "Được. Bước nhập dữ liệu đầu kỳ gồm: danh sách người, cây tuyến, số dư hoa hồng đang còn. Dữ liệu cũ được giữ nguyên làm bản đối chiếu, không xoá.",
  },
  {
    q: "Có dùng được cho nhiều công ty con hoặc nhiều thương hiệu không?",
    a: "Có. Mỗi thương hiệu có chính sách và cây đại lý riêng, dùng chung một tài khoản quản trị. Người dùng cuối vẫn chỉ thấy một tài khoản NOOI.",
  },
  {
    q: "Bao lâu thì chạy được?",
    a: "Giai đoạn 1 (cây đại lý, chính sách, sổ thu nhập, đối soát) thường 8–10 tuần. Phần báo cáo nâng cao và thăng hạng làm tiếp ở giai đoạn 2 nếu cần.",
  },
];

export default function BanHangDaiLy() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a0a2e] via-[#2a1840] to-[#1a0a2e]" />
        <div className="absolute -left-16 top-0 h-72 w-72 rounded-full bg-amber-500/10 blur-[90px]" />

        <Phan className="relative py-14 sm:py-20">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3.5 py-1.5 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Bán hàng · Đại lý · Cộng tác viên
          </p>

          <TieuDe as="h1" className="max-w-3xl">
            Chính sách hoa hồng đúng ngay từ lúc phát sinh — không phải tính lại cuối tháng.
          </TieuDe>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Hệ thống giữ một cây đại lý – cộng tác viên – người giới thiệu, gắn mỗi đơn hàng với đúng
            người đã mang đơn về, và tính hoa hồng theo chính sách có ngày hiệu lực. Mỗi người tự thấy
            thu nhập của mình; kế toán chốt kỳ bằng một bảng đối chiếu được từng dòng.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Nut href="#chan-doan">Nhận chẩn đoán miễn phí</Nut>
            <Nut href="/don-hang-logistics" kieu="vien">
              Cần cả đơn hàng & vận chuyển?
            </Nut>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              ["Chính sách", "Có phiên bản, không hồi tố"],
              ["Số dư", "Tính lại được từ sổ cái"],
              ["Đối soát", "Từng dòng có nguồn gốc"],
              ["Quyền xem", "Mỗi người thấy phần của mình"],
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
        <TieuDe className="max-w-2xl">Sáu dấu hiệu cho thấy bảng hoa hồng đang được quản lý bằng trí nhớ.</TieuDe>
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
        <TieuDe className="max-w-2xl">Sáu khối, ghép theo đúng việc bạn đang làm.</TieuDe>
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
            <TieuDe as="h3">Vì sao hoa hồng ở đây không bị “tính lại”</TieuDe>
            <div className="mt-4">
              <DanhSach
                items={[
                  "Chính sách được lưu thành phiên bản, mỗi phiên bản có ngày bắt đầu và ngày kết thúc",
                  "Khi một đơn phát sinh, hệ thống chụp lại đúng phiên bản chính sách đang có hiệu lực tại thời điểm đó",
                  "Mọi khoản hoa hồng là một dòng trong sổ cái, không có cột nào bị sửa đè",
                  "Điều chỉnh (nếu có) là một dòng mới có lý do và người duyệt, không phải sửa số cũ",
                  "Vì vậy số dư cuối kỳ luôn bằng tổng các dòng — kiểm tra được bằng máy, không cần tin người",
                ]}
              />
            </div>
          </The>

          <div className="space-y-4">
            <The>
              <Nhan>Kết quả</Nhan>
              <TieuDe as="h3">Bạn kiểm chứng được, không cần tin</TieuDe>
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
                Đang dùng phần mềm khác? Không phải bỏ. Hệ thống này có thể nhận đơn từ hệ thống cũ
                qua API hoặc nhập định kỳ, và giữ song song trong giai đoạn chuyển.
              </p>
              <Link href="/van-hanh-ai" className="mt-3 inline-flex text-sm font-semibold text-primary">
                Xem cả phần vận hành nội bộ →
              </Link>
            </The>
          </div>
        </div>
      </Phan>

      <Phan className="py-16">
        <Nhan>Phạm vi & thời gian</Nhan>
        <TieuDe className="max-w-2xl">Chia giai đoạn để bạn thấy giá trị trước khi trả phần lớn tiền.</TieuDe>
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
                ["1 · Nền", "Cây đại lý, mã giới thiệu, chính sách, sổ thu nhập, đối soát kỳ", "8 – 10 tuần"],
                ["2 · Mở rộng", "Báo cáo lãi gộp theo tuyến, thăng hạng, cảnh báo bất thường", "3 – 4 tuần"],
                ["3 · Di động", "App iOS/Android dùng chung mã nguồn, quét mã, thông báo", "4 – 5 tuần"],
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
          Báo giá theo phạm vi, chốt sau bước chẩn đoán. Không phát sinh ngoài phạm vi nếu không có
          xác nhận bằng văn bản.
        </p>
      </Phan>

      <Phan id="chan-doan" className="py-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-start">
          <div>
            <Nhan>Bắt đầu</Nhan>
            <TieuDe className="max-w-lg">Cho chúng tôi xem bảng hoa hồng hiện tại của bạn.</TieuDe>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Chỉ cần một tấm ảnh chụp bảng tính hoặc kể lại cách đang tính. Trong 1 ngày làm việc,
              bạn nhận được nhận xét: chỗ nào sẽ vỡ khi số đại lý tăng gấp ba, và cách sửa rẻ nhất.
            </p>
          </div>
          <ChanDoanForm dichVu="ban-hang-dai-ly" tieuDe="Chẩn đoán hệ thống bán hàng & đại lý" />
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
