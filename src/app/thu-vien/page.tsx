import { Metadata } from "next";
import { LibraryView } from "@/components/LibraryView";

export const metadata: Metadata = {
  title: "Thư viện Da liễu – DermaAI",
  description:
    "Tra cứu nhanh dấu hiệu nhận biết, nguyên nhân và lưu ý chăm sóc cho nấm da đầu, nấm tay/tổ đỉa, nứt nẻ gót chân, viêm da cơ địa và chăm sóc da mặt.",
};

export default function LibraryPage() {
  return <LibraryView />;
}
