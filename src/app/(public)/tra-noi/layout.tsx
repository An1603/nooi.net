import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trà Nối — 90 phút, 12 chỗ, một câu hỏi đủ tốt | NOOI",
  description:
    "Buổi trà tối thứ Sáu tại Măng Đen: 90 phút, 12 chỗ, không bán gì. Ba điều chúng tôi không bán, sáu chặng của một buổi, và chỗ để bạn giữ một chỗ.",
  keywords: ["Trà Nối", "NOOI", "Măng Đen", "buổi trà", "chuyển hoá", "chánh niệm", "cộng đồng"],
  openGraph: {
    title: "Trà Nối — 90 phút, 12 chỗ",
    description: "Không bán chữa lành, không bán hạnh phúc, không bán tương lai. Chỉ có trà và một câu hỏi đủ tốt.",
    locale: "vi_VN",
    type: "website",
    siteName: "NOOI",
  },
  robots: { index: true, follow: true },
};

export default function TraNoiLayout({ children }: { children: React.ReactNode }) {
  return children;
}
