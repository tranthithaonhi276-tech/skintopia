import { ShieldAlert } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-teal-100 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 flex items-start gap-3">
          <ShieldAlert className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-amber-900 leading-relaxed">
            <strong className="font-semibold">Lưu ý miễn trừ trách nhiệm y tế:</strong>{" "}
            Thông tin phân tích và gợi ý sản phẩm từ <strong>DermaAI</strong> chỉ mang tính
            chất tham khảo hỗ trợ chăm sóc da, không thay thế chẩn đoán, kê đơn hay phác đồ
            điều trị của bác sĩ chuyên khoa da liễu. Nếu tình trạng da có dấu hiệu lan rộng,
            mưng mủ, chảy dịch hoặc kéo dài, hãy đến cơ sở y tế uy tín để được thăm khám.
          </p>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} DermaAI – Nền tảng tư vấn dược mỹ phẩm thông minh.</p>
          <p>Dữ liệu đánh giá minh bạch theo chỉ số Trust Score.</p>
        </div>
      </div>
    </footer>
  );
}
