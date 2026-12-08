import { Suspense } from "react";
import { Metadata } from "next";
import { DiagnosticWorkspace } from "@/components/DiagnosticWorkspace";

export const metadata: Metadata = {
  title: "Tư vấn cá nhân hóa – Skintopia",
  description:
    "Mượt, Shark và Cự Cãi tư vấn chọn mỹ phẩm theo loại da, tình trạng da, thành phần và ngân sách của bạn.",
};

export default function ConsultPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-16 text-center text-sm text-slate-500">
          Đang mở không gian tư vấn Skintopia...
        </div>
      }
    >
      <DiagnosticWorkspace />
    </Suspense>
  );
}
