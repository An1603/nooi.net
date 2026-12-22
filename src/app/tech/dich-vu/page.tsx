import type { Metadata } from "next";
import Link from "next/link";
import ChanDoanForm from "@/components/tech/ChanDoanForm";
import { DanhSach, Nhan, Nut, Phan, The, TieuDe } from "@/components/tech/TechUI";

export const metadata: Metadata = {
  title: "Dịch vụ & sản phẩm",
  description:
    "Ba dạng phần mềm NOOI Tech chuyên gia công, đầu tư hoặc hợp tác khai thác: hệ thống bán hàng – đại lý, nền tảng đơn hàng – vận chuyển, và vận hành nội bộ có AI.",
  alternates: { canonical: "/dich-vu" },
};

const SAN_PHAM = [
  {
    ma: "01",
    href: "/ban-hang-dai-ly",
    ten: "Hệ thống bán hàng & chính sách đại lý",
    moTa:
      "Dành cho đơn vị bán qua đại lý, cộng tác viên, người giới thiệu hoặc tiếp thị liên kết: cần biết ai mang đơn về, ai hưởng bao nhiêu, và chính sách đổi giữa năm mà không sai lịch sử.",
    y: [
      "Cây đại lý – cộng tác viên nhiều tầng, mã giới thiệu riêng từng người",
      "Chính sách hoa hồng có phiên bản, áp theo ngày hiệu lực, không hồi tố",
      "Sổ thu nhập từng người, đối soát chi trả theo kỳ, xuất bảng cho kế toán",
      "Chặn tự giới thiệu, trùng thiết bị, trùng tài khoản nhận tiền",
      "Báo cáo lãi gộp theo tuyến thay vì chỉ tổng doanh thu",
    ],
    hopVoi: "Đại lý phân phối, mạng cộng tác viên bán hàng, đơn vị chạy tiếp thị liên kết",
    thoiGian: "8 – 10 tuần cho giai đoạn chạy được",
  },
  {
    ma: "02",
    href: "/don-hang-logistics",
    ten: "Nền tảng lên đơn & nối vận chuyển",
    moTa:
      "Dành cho đơn vị bán đa kênh, hoặc đơn vị đứng giữa nhiều cửa hàng và các hãng vận chuyển: cần một chỗ nhìn thấy toàn bộ đơn, trạng thái và tiền thu hộ.",
    y: [
      "Nhận đơn từ tay, Excel hoặc API — mỗi đơn một khoá, không tạo trùng",
      "Nối GHN, J&T và hãng khác; in vận đơn hàng loạt; đồng bộ trạng thái hai chiều",
      "Đối soát COD theo ngày, phân loại chênh lệch: thiếu đơn, sai phí, hoàn chưa nhập",
      "Công nợ và hạn mức từng cửa hàng, sao kê theo kỳ",
      "Trang tra cứu cho người mua, thông báo Zalo ZNS hoặc SMS",
    ],
    hopVoi: "Đơn vị vận hành đơn hàng, chủ shop đa kênh, đơn vị thu hộ COD",
    thoiGian: "9 tuần web + PWA; 5 tuần nữa cho app hai nền tảng",
  },
  {
    ma: "03",
    href: "/van-hanh-ai",
    ten: "Vận hành nội bộ – hành chính – pháp lý, có AI",
    moTa:
      "Dành cho đơn vị mà quy trình, hồ sơ và câu trả lời đang nằm trong đầu vài người: cần đưa ra khỏi đầu người, có hạn chót, có người chịu trách nhiệm, và có trợ lý tra cứu đáng tin.",
    y: [
      "Đơn từ, luồng phê duyệt theo cấp và số tiền, uỷ quyền khi vắng",
      "Kho hồ sơ pháp lý và hợp đồng có hạn, nhắc trước 90/60/30 ngày",
      "Văn bản đến – đi theo số văn thư, có người xử lý và hạn xử lý",
      "Trợ lý AI trả lời từ tài liệu nội bộ, kèm tên tệp và đoạn trích",
      "Phân quyền theo vai trò, nhật ký mọi thao tác, công tắc tắt AI",
    ],
    hopVoi: "Doanh nghiệp 20–200 người, đơn vị nhiều chi nhánh, tổ chức có hồ sơ pháp lý dày",
    thoiGian: "4 – 6 tuần mỗi lớp; làm được từng lớp một",
  },
];

const HINH_THUC = [
  {
    ten: "1 · Gia công theo hợp đồng",
    moTa:
      "Cách phổ biến nhất. Bạn trả phí theo mốc bàn giao, nhận mã nguồn và toàn bộ quyền sử dụng. Chúng tôi không giữ dữ liệu, không khoá bạn vào nhà cung cấp.",
    traoDoi: "Phí theo giai đoạn, thanh toán theo mốc nghiệm thu",
    nhan: "Sản phẩm thuộc về bạn, sửa tiếp được bất kỳ lúc nào",
    phuHop: "Cần chắc chắn, ngân sách rõ, muốn tự chủ công nghệ",
  },
  {
    ten: "2 · Đồng hành đầu tư",
    moTa:
      "Khi bài toán đã có khách trả tiền và mô hình rõ, chúng tôi có thể giảm hoặc hoãn một phần phí để cùng sở hữu kết quả. Phần còn lại chia theo thoả thuận bằng văn bản cho từng dự án.",
    traoDoi: "Một phần công sức đổi lấy phần chia doanh thu hoặc phần sở hữu",
    nhan: "Có đội kỹ thuật đồng hành dài hạn, không phải trả hết trước",
    phuHop: "Sản phẩm đã có doanh thu hoặc cam kết phân phối bằng văn bản",
  },
  {
    ten: "3 · Hợp tác khai thác",
    moTa:
      "NOOI Tech đã có sản phẩm nền cho ba bài toán trên. Nếu bạn có khách, có ngành, có đội vận hành — hai bên cùng khai thác: chúng tôi lo phần hệ thống, bạn lo phần thị trường, doanh thu chia theo thoả thuận.",
    traoDoi: "Hệ thống và đội kỹ thuật, đổi lấy kênh khách và vận hành",
    nhan: "Không phải xây từ đầu, có sản phẩm chạy được ngay",
    phuHop: "Đơn vị có tệp khách sẵn hoặc đang vận hành dịch vụ liên quan",
  },
];

const DIEU_KIEN = [
  "Có ít nhất một khách đang trả tiền, hoặc một cam kết phân phối viết thành văn bản",
  "Người quyết định ngồi cùng trong suốt dự án, không đổi qua nhiều khâu",
  "Dữ liệu và quy trình hiện tại cho xem được — không cần đẹp, cần thật",
];

const KHONG_NHAN = [
  "Dự án chỉ có ý tưởng, chưa có khách và chưa có ai bỏ tiền",
  "Yêu cầu làm \"giống app X\" nhưng không nói được việc gì đang đau",
  "Dự án cần vượt rào pháp lý, hoặc cần che giấu dòng tiền",
  "Dự án đòi bàn giao trước, thanh toán sau, không có mốc ràng buộc",
];

export default function DichVuSanPham() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a0a2e] via-[#241640] to-[#1a0a2e]" />
        <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-amber-500/10 blur-[90px]" />
        <div className="absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-violet-600/10 blur-[100px]" />

        <Phan className="relative py-14 sm:py-20">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3.5 py-1.5 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Dịch vụ – Sản phẩm
          </p>

          <TieuDe as="h1" className="max-w-3xl">
            Ba dạng phần mềm, ba cách làm cùng nhau.
          </TieuDe>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Đây là những hệ thống NOOI Tech trực tiếp xây và đang vận hành. Mỗi dạng có thể nhận
            theo hợp đồng gia công, hoặc đồng hành đầu tư, hoặc hợp tác khai thác — tuỳ việc bên bạn
            đang có gì.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Nut href="#hinh-thuc">Xem ba hình thức hợp tác</Nut>
            <Nut href="#chan-doan" kieu="vien">
              Nhận chẩn đoán miễn phí
            </Nut>
          </div>
        </Phan>
      </section>

      <Phan className="py-16">
        <Nhan>Sản phẩm</Nhan>
        <TieuDe className="max-w-2xl">Ba bài toán, mỗi bài toán đã có hệ thống chạy được.</TieuDe>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Làm riêng từng cái được. Làm cả ba cũng được — vì cùng một tài khoản, cùng một cơ sở dữ
          liệu, nên mở rộng không phải làm lại từ đầu.
        </p>

        <div className="mt-8 space-y-5">
          {SAN_PHAM.map((s) => (
            <The key={s.href} className="flex flex-col gap-5 lg:flex-row lg:items-start">
              <div className="lg:w-[46%]">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-primary">{s.ma}</span>
                  <h3 className="text-lg font-semibold leading-snug text-foreground sm:text-xl">
                    {s.ten}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.moTa}</p>

                <dl className="mt-4 grid gap-2 text-xs sm:grid-cols-2">
                  <div>
                    <dt className="text-muted-foreground/70 uppercase tracking-[0.1em]">Hợp với</dt>
                    <dd className="mt-1 text-muted-foreground">{s.hopVoi}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground/70 uppercase tracking-[0.1em]">Thời gian</dt>
                    <dd className="mt-1 text-muted-foreground">{s.thoiGian}</dd>
                  </div>
                </dl>

                <Link
                  href={s.href}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5"
                >
                  Xem chi tiết <span aria-hidden>→</span>
                </Link>
              </div>

              <div className="lg:flex-1 lg:border-l lg:border-border lg:pl-6">
                <DanhSach items={s.y} />
              </div>
            </The>
          ))}
        </div>
      </Phan>

      <Phan id="hinh-thuc" className="py-16">
        <Nhan>Hình thức hợp tác</Nhan>
        <TieuDe className="max-w-2xl">Không phải lúc nào cũng là hợp đồng gia công.</TieuDe>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Cùng một hệ thống, ba cách đi. Điều kiện cụ thể của từng dự án được ghi thành văn bản trước
          khi bắt đầu — không có mức chung công bố trên trang này.
        </p>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {HINH_THUC.map((h) => (
            <The key={h.ten} className="flex flex-col">
              <h3 className="text-base font-semibold text-foreground">{h.ten}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{h.moTa}</p>
              <dl className="mt-4 space-y-3 border-t border-border pt-4 text-xs">
                <div>
                  <dt className="text-muted-foreground/70 uppercase tracking-[0.1em]">Trao đổi</dt>
                  <dd className="mt-1 text-muted-foreground">{h.traoDoi}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground/70 uppercase tracking-[0.1em]">Bạn nhận</dt>
                  <dd className="mt-1 text-muted-foreground">{h.nhan}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground/70 uppercase tracking-[0.1em]">Phù hợp khi</dt>
                  <dd className="mt-1 text-muted-foreground">{h.phuHop}</dd>
                </div>
              </dl>
            </The>
          ))}
        </div>

        <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
          Mọi hình thức đều có một điểm chung: phạm vi, mốc bàn giao và điều kiện chấm dứt được viết
          trước. Không có chuyện &ldquo;làm xong rồi tính&rdquo;.
        </p>
      </Phan>

      <Phan className="py-16">
        <div className="grid gap-6 lg:grid-cols-2">
          <The nhanManh>
            <Nhan>Điều kiện tối thiểu</Nhan>
            <TieuDe as="h3">Ba điều kiện để chúng tôi nhận đầu tư hoặc hợp tác</TieuDe>
            <div className="mt-4">
              <DanhSach items={DIEU_KIEN} />
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              Gia công theo hợp đồng không cần đủ ba điều kiện này — chỉ cần phạm vi rõ và ngân sách.
            </p>
          </The>

          <The>
            <Nhan>Nói thẳng</Nhan>
            <TieuDe as="h3">Việc chúng tôi không nhận</TieuDe>
            <div className="mt-4">
              <DanhSach items={KHONG_NHAN} />
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              Từ chối sớm rẻ hơn cho cả hai bên. Nếu việc của bạn nằm trong danh sách này, chúng tôi
              sẽ nói ngay ở buổi đầu, không giữ lại để báo giá.
            </p>
          </The>
        </div>
      </Phan>

      <Phan id="chan-doan" className="py-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-start">
          <div>
            <Nhan>Bắt đầu</Nhan>
            <TieuDe className="max-w-lg">Cho chúng tôi biết bạn đang ở dạng nào.</TieuDe>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Ghi rõ trong ô cuối: bạn cần gia công, muốn bàn chuyện đầu tư, hay có kênh khách để
              cùng khai thác. Chúng tôi trả lời bằng người thật, trong 1 ngày làm việc.
            </p>
            <div className="mt-5">
              <DanhSach
                items={[
                  "Không cần chuẩn bị tài liệu; mang theo thứ đang dùng là đủ",
                  "Không đưa thông tin của bạn vào danh sách quảng cáo",
                  "Nếu chưa phù hợp, chúng tôi nói thẳng và giới thiệu người làm được",
                ]}
              />
            </div>
          </div>

          <ChanDoanForm
            dichVu="dich-vu"
            tieuDe="Trao đổi về dịch vụ & hình thức hợp tác"
            moTa="Năm câu ngắn. Trong 1 ngày làm việc, bạn nhận được nhận xét về bài toán đang mô tả và hình thức hợp tác phù hợp nhất — gia công, đầu tư hay cùng khai thác."
          />
        </div>
      </Phan>

      <Phan className="pb-20">
        <div className="rounded-2xl border border-primary/30 bg-gradient-to-br from-card to-background p-6 text-center sm:p-10">
          <TieuDe className="mx-auto max-w-2xl">
            Có hệ thống muốn mở rộng, hoặc có kênh khách muốn dùng sản phẩm sẵn?
          </TieuDe>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Hai trường hợp đó đều bắt đầu bằng một buổi nói chuyện, không phải bằng báo giá.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Nut href="#chan-doan">Đặt buổi trao đổi</Nut>
            <Nut href="mailto:hi@nooi.net" kieu="vien">
              hi@nooi.net
            </Nut>
          </div>
        </div>
      </Phan>
    </>
  );
}
