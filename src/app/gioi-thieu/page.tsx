import { Metadata } from "next";
import { IntroView } from "@/components/IntroView";

export const metadata: Metadata = {
  title: "Giới thiệu & Đội ngũ Linh vật – DermaAI",
  description:
    "Tìm hiểu về DermaAI, Bộ 3 Nhân viên Linh vật (Cua, Cá Mập, Cá Sấu), hướng dẫn sử dụng 3 bước và phản hồi từ người dùng.",
};

export default function IntroPage() {
  return <IntroView />;
}
