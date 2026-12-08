import {
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Stethoscope,
  Sparkles,
  Camera,
  Lightbulb,
} from "lucide-react";
import { AnalyzeResponse } from "@/types/derma";
import { MascotGuide } from "@/components/MascotGuide";

interface AnalysisReportProps {
  result: AnalyzeResponse;
}

export function AnalysisReport({ result }: AnalysisReportProps) {
  return (
    <section className="space-y-4">
      {/* Chuyên viên Cua phụ trách phân tích da */}
      <MascotGuide
        mascotId="cua"
        stepLabel="Phân tích da & Thành phần"
        message={
          result.isMedicalCondition
            ? "Cua đã soi xong rồi nhé. Tình trạng này có dấu hiệu bệnh lý da liễu cần được bác sĩ da liễu thật thăm khám trực tiếp — Cua đã ẩn nút thêm vào giỏ đối với mỹ phẩm thông thường để đảm bảo an toàn cho bạn."
            : "Cua đã soi kỹ tình trạng da và bảng hoạt chất rồi đây. Bạn xem kỹ nhóm hoạt chất nên dùng và cần tránh bên dưới trước khi chọn sản phẩm nhé!"
        }
      />

      {/* Mandatory Medical Warning Banner */}
      {result.isMedicalCondition && result.medicalWarning && (
        <div
          role="alert"
          className="rounded-2xl border-2 border-rose-300 bg-rose-50/90 p-5 shadow-sm"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-600 text-white shadow-xs">
              <Stethoscope className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-rose-600 px-2.5 py-0.5 text-[11px] font-bold text-white uppercase tracking-wide">
                  <AlertTriangle className="h-3 w-3" />
                  Lưu ý bệnh lý da liễu
                </span>
                <h3 className="text-base font-bold text-rose-950">
                  {result.medicalWarning.title}
                </h3>
              </div>
              <p className="mt-2 text-sm text-rose-900 leading-relaxed">
                {result.medicalWarning.message}
              </p>

              {result.medicalWarning.redFlags.length > 0 && (
                <div className="mt-3 rounded-xl bg-white/80 border border-rose-200/80 p-3">
                  <p className="text-xs font-semibold text-rose-900 mb-1.5">
                    Cần đến gặp bác sĩ da liễu ngay nếu có các dấu hiệu sau:
                  </p>
                  <ul className="space-y-1 text-xs text-rose-800 list-disc pl-4">
                    {result.medicalWarning.redFlags.map((flag, idx) => (
                      <li key={idx}>{flag}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Main AI Analysis Card */}
      <div className="rounded-2xl border border-teal-100 bg-white p-5 sm:p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 border border-teal-200/70">
                <Sparkles className="h-3.5 w-3.5" />
                {result.analysisMode === "gemini"
                  ? `Phân tích bởi ${result.modelUsed || "Gemini 2.5 Flash"}`
                  : "Chế độ Mock AI dự phòng"}
              </div>
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold border ${
                  result.severityLevel === "nặng"
                    ? "bg-rose-50 text-rose-700 border-rose-200"
                    : result.severityLevel === "trung bình"
                    ? "bg-amber-50 text-amber-800 border-amber-200"
                    : "bg-emerald-50 text-emerald-700 border-emerald-200"
                }`}
              >
                Mức độ: {result.severityLevel}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              {result.primaryConditionName}
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {result.detectedConditions.map((cond) => (
              <span
                key={cond.id}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold border ${
                  cond.isMedicalCondition
                    ? "bg-amber-50 text-amber-800 border-amber-200"
                    : "bg-teal-50 text-teal-800 border-teal-200"
                }`}
              >
                {cond.name}
                <span className="opacity-75">({cond.confidence}%)</span>
              </span>
            ))}
          </div>
        </div>

        {/* Fallback info banner when GEMINI_API_KEY is not configured */}
        {result.fallbackReason && (
          <div className="mt-4 rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs text-slate-600">
            <strong className="text-slate-800">Lưu ý chế độ AI:</strong>{" "}
            {result.fallbackReason}
          </div>
        )}

        {/* Image note if uploaded */}
        {result.imageAssessmentNote && (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-sky-50/70 border border-sky-200/70 px-3.5 py-2.5 text-xs text-sky-900">
            <Camera className="h-4 w-4 text-sky-600 shrink-0 mt-0.5" />
            <p className="leading-relaxed">{result.imageAssessmentNote}</p>
          </div>
        )}

        {/* Summary & Causes */}
        <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 space-y-3">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide">
              Nhận định &amp; Nguyên nhân thường gặp
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">{result.summary}</p>
            <ul className="space-y-1.5 text-sm text-slate-600">
              {result.explanation.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-teal-50/50 border border-teal-100 p-4">
            <h3 className="text-sm font-bold text-teal-900 flex items-center gap-1.5 mb-2.5">
              <Lightbulb className="h-4 w-4 text-teal-600" />
              Lưu ý chăm sóc tại nhà
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
              {result.careTips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Ingredients: Recommended vs Avoid */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-emerald-200/70 bg-emerald-50/40 p-4">
            <h3 className="text-sm font-bold text-emerald-900 flex items-center gap-1.5 mb-3">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Hoạt chất nên ưu tiên
            </h3>
            <div className="space-y-2.5">
              {result.recommendedIngredients.map((ing, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-white/90 border border-emerald-100 p-2.5"
                >
                  <p className="text-xs font-bold text-emerald-800">{ing.name}</p>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    {ing.reason}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-amber-200/80 bg-amber-50/40 p-4">
            <h3 className="text-sm font-bold text-amber-950 flex items-center gap-1.5 mb-3">
              <XCircle className="h-4 w-4 text-amber-600" />
              Thành phần &amp; Thói quen cần tránh
            </h3>
            <div className="space-y-2.5">
              {result.ingredientsToAvoid.map((ing, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-white/90 border border-amber-100 p-2.5"
                >
                  <p className="text-xs font-bold text-amber-900">{ing.name}</p>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    {ing.reason}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
