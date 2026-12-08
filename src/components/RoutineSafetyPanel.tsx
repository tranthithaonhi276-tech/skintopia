"use client";

import {
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  Info,
  Sun,
  Moon,
  CalendarClock,
  X,
  ShoppingBag,
} from "lucide-react";
import { RankedProduct } from "@/types/derma";
import { evaluateRoutineSafety } from "@/lib/routineSafety";
import { MascotGuide } from "@/components/MascotGuide";
import { formatVND } from "@/lib/format";

interface RoutineSafetyPanelProps {
  selectedProducts: RankedProduct[];
  onRemoveProduct: (productId: string) => void;
  onResetToSafeDefault: () => void;
  onAddComboToCart?: (products: RankedProduct[]) => void;
  disableComboCart?: boolean;
}

export function RoutineSafetyPanel({
  selectedProducts,
  onRemoveProduct,
  onResetToSafeDefault,
  onAddComboToCart,
  disableComboCart = false,
}: RoutineSafetyPanelProps) {
  const report = evaluateRoutineSafety(selectedProducts);
  const comboTotal = selectedProducts.reduce((sum, p) => sum + p.price, 0);

  const statusStyles =
    report.status === "conflict"
      ? {
          border: "border-rose-300",
          bg: "bg-rose-50/70",
          badge: "bg-rose-600 text-white",
          icon: ShieldAlert,
          iconColor: "text-rose-600",
        }
      : report.status === "caution"
      ? {
          border: "border-amber-300",
          bg: "bg-amber-50/70",
          badge: "bg-amber-600 text-white",
          icon: AlertTriangle,
          iconColor: "text-amber-600",
        }
      : {
          border: "border-emerald-200",
          bg: "bg-emerald-50/60",
          badge: "bg-emerald-600 text-white",
          icon: ShieldCheck,
          iconColor: "text-emerald-600",
        };

  const StatusIcon = statusStyles.icon;

  return (
    <section className="space-y-4">
      <MascotGuide
        mascotId="ca-map"
        stepLabel="Kiểm tra tương tác & An toàn"
        message={
          selectedProducts.length > 0
            ? `Cá Mập đang kiểm tra ${selectedProducts.length} sản phẩm trong lộ trình của bạn. Dùng quá nhiều mỹ phẩm hoặc thuốc bôi cùng lúc có thể gây kích ứng — hãy xem đánh giá an toàn bên dưới trước khi kết hợp nhé!`
            : undefined
        }
      />

      <div
        className={`rounded-3xl border ${statusStyles.border} ${statusStyles.bg} p-5 sm:p-6 shadow-xs space-y-5`}
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-xs border border-white">
              <StatusIcon className={`h-5 w-5 ${statusStyles.iconColor}`} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${statusStyles.badge}`}
                >
                  {report.status === "conflict"
                    ? "Cảnh báo xung đột / quá tải"
                    : report.status === "caution"
                    ? "Cần tách buổi sử dụng"
                    : "An toàn để kết hợp"}
                </span>
                <h3 className="text-base font-bold text-slate-900">
                  {report.headline}
                </h3>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-slate-700 leading-relaxed">
                {report.summary}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {onAddComboToCart && selectedProducts.length > 0 && !disableComboCart && (
              <button
                type="button"
                onClick={() => onAddComboToCart(selectedProducts)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-teal-700 transition-colors cursor-pointer"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                Thêm cả Combo ({formatVND(comboTotal)})
              </button>
            )}
            <button
              type="button"
              onClick={onResetToSafeDefault}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Gợi ý lại Combo an toàn
            </button>
          </div>
        </div>

        {/* Selected Routine Chips */}
        {selectedProducts.length > 0 && (
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-slate-600 mb-2">
              Sản phẩm đang kiểm tra trong lộ trình ({selectedProducts.length}):
            </p>
            <div className="flex flex-wrap gap-2">
              {selectedProducts.map((item) => (
                <div
                  key={item.id}
                  className="inline-flex items-center gap-2 rounded-xl bg-white border border-slate-200 px-3 py-1.5 text-xs shadow-2xs"
                >
                  <span className="font-semibold text-slate-800 max-w-[220px] truncate">
                    {item.name}
                  </span>
                  <span className="text-teal-700 font-bold">
                    {formatVND(item.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onRemoveProduct(item.id)}
                    aria-label={`Bỏ ${item.name} khỏi lộ trình`}
                    className="rounded-md p-0.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Detected Conflicts / Interactions */}
        {report.conflicts.length > 0 && (
          <div className="space-y-2.5">
            {report.conflicts.map((conflict) => {
              const cardColor =
                conflict.severity === "danger"
                  ? "border-rose-200 bg-white"
                  : conflict.severity === "warning"
                  ? "border-amber-200 bg-white"
                  : "border-sky-200 bg-white";
              const titleColor =
                conflict.severity === "danger"
                  ? "text-rose-800"
                  : conflict.severity === "warning"
                  ? "text-amber-900"
                  : "text-sky-900";
              return (
                <div
                  key={conflict.id}
                  className={`rounded-2xl border p-4 ${cardColor}`}
                >
                  <p className={`text-xs sm:text-sm font-bold flex items-center gap-1.5 ${titleColor}`}>
                    {conflict.severity === "info" ? (
                      <Info className="h-4 w-4 shrink-0" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 shrink-0" />
                    )}
                    {conflict.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    {conflict.description}
                  </p>
                  <p className="mt-2 rounded-xl bg-teal-50/70 border border-teal-100 px-3 py-2 text-xs text-teal-900">
                    <strong>Khuyến nghị an toàn:</strong> {conflict.recommendation}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {/* Suggested Safe Schedule */}
        {selectedProducts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
            <div className="rounded-2xl bg-white border border-slate-200/80 p-3.5">
              <p className="text-xs font-bold text-amber-700 flex items-center gap-1.5 mb-2">
                <Sun className="h-4 w-4" />
                Buổi Sáng
              </p>
              {report.suggestedSchedule.morning.length > 0 ? (
                <ul className="space-y-1.5 text-xs text-slate-600 list-disc pl-4">
                  {report.suggestedSchedule.morning.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-400">
                  Làm sạch dịu nhẹ + Chống nắng phổ rộng.
                </p>
              )}
            </div>

            <div className="rounded-2xl bg-white border border-slate-200/80 p-3.5">
              <p className="text-xs font-bold text-indigo-700 flex items-center gap-1.5 mb-2">
                <Moon className="h-4 w-4" />
                Buổi Tối
              </p>
              {report.suggestedSchedule.evening.length > 0 ? (
                <ul className="space-y-1.5 text-xs text-slate-600 list-disc pl-4">
                  {report.suggestedSchedule.evening.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-400">
                  Dưỡng ẩm phục hồi cơ bản.
                </p>
              )}
            </div>

            <div className="rounded-2xl bg-white border border-slate-200/80 p-3.5">
              <p className="text-xs font-bold text-teal-700 flex items-center gap-1.5 mb-2">
                <CalendarClock className="h-4 w-4" />
                Cách ngày / Theo tuần
              </p>
              {report.suggestedSchedule.weeklyOrAsNeeded.length > 0 ? (
                <ul className="space-y-1.5 text-xs text-slate-600 list-disc pl-4">
                  {report.suggestedSchedule.weeklyOrAsNeeded.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-400">
                  Không có sản phẩm đặc trị cần giãn tần suất.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
