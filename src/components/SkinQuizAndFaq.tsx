"use client";

import { useState } from "react";
import { ChevronDown, Sparkles, RotateCcw, ArrowRight } from "lucide-react";
import { ConditionId } from "@/types/derma";
import { MascotAvatar } from "@/components/MascotAvatar";

interface SkinQuizAndFaqProps {
  onJumpToEveryday: (skinType: ConditionId | "all") => void;
}

const QUIZ_QUESTIONS = [
  {
    id: "after-wash",
    question: "Sau khi rửa mặt 30 phút (chưa bôi gì), da bạn cảm thấy thế nào?",
    options: [
      { label: "Căng rát, hơi khô ở hai bên má", tag: "da-kho" as ConditionId },
      { label: "Nhanh đổ dầu bóng khắp mặt hoặc vùng chữ T", tag: "da-dau" as ConditionId },
      { label: "Dễ ửng đỏ, hơi châm chích hoặc ngứa nhẹ", tag: "da-nhay-cam" as ConditionId },
      { label: "Thoải mái, không quá khô cũng không quá bóng", tag: "da-kho" as ConditionId },
    ],
  },
  {
    id: "midday",
    question: "Đến giữa trưa, tình trạng bề mặt da của bạn thường ra sao?",
    options: [
      { label: "Bóng dầu rõ, lỗ chân lông vùng mũi nhìn thấy rõ", tag: "da-dau" as ConditionId },
      { label: "Hơi mốc phấn, khô ở khóe miệng/cánh mũi", tag: "da-kho" as ConditionId },
      { label: "Hay đỏ ửng khi ra nắng hoặc vào phòng điều hòa", tag: "da-nhay-cam" as ConditionId },
      { label: "Đổ dầu nhẹ vùng trán mũi nhưng hai má vẫn khô", tag: "da-dau" as ConditionId },
    ],
  },
  {
    id: "concern",
    question: "Điều gì bạn muốn cải thiện hoặc ưu tiên nhất khi chọn mỹ phẩm?",
    options: [
      { label: "Kiềm dầu, thoáng nhẹ, hạn chế mụn", tag: "da-dau" as ConditionId },
      { label: "Cấp ẩm mềm mịn, chống khô bong tróc", tag: "da-kho" as ConditionId },
      { label: "Cực kỳ dịu nhẹ, không hương liệu, ít kích ứng", tag: "da-nhay-cam" as ConditionId },
      { label: "Làm sáng đều màu và chống nắng bảo vệ tốt", tag: "tham-nam" as ConditionId },
    ],
  },
];

const SKIN_TYPE_RESULT: Record<
  ConditionId,
  { title: string; summary: string; tip: string }
> = {
  "da-dau": {
    title: "Bạn thiên về Da dầu / Hỗn hợp thiên dầu",
    summary:
      "Tuyến bã nhờn hoạt động mạnh, ưu tiên kết cấu dạng gel/sữa mỏng nhẹ, thấm ráo và làm sạch sâu dịu nhẹ.",
    tip: "Nên chọn kem chống nắng dạng sữa ráo mịn, nước tẩy trang không dầu và sữa rửa mặt pH 5.5.",
  },
  "da-kho": {
    title: "Bạn thiên về Da khô / Thiếu ẩm",
    summary:
      "Da dễ mất nước trong phòng điều hòa hoặc thời tiết hanh khô, cần bổ sung chất hút ẩm (HA, Glycerin) và khóa ẩm (Ceramide, Petrolatum).",
    tip: "Tránh sản phẩm tạo bọt quá mạnh hoặc chứa cồn khô nồng độ cao; nhớ dưỡng môi đều đặn mỗi tối.",
  },
  "da-nhay-cam": {
    title: "Bạn thiên về Da nhạy cảm / Dễ kích ứng",
    summary:
      "Hàng rào bảo vệ da mỏng nên dễ ửng đỏ trước hương liệu, tinh dầu hoặc thay đổi thời tiết.",
    tip: "Ưu tiên nước tẩy trang Micellar nắp hồng dịu nhẹ, chống nắng thuần vật lý và kem dưỡng phục hồi B5/Rau má.",
  },
  "tham-nam": {
    title: "Da cần ưu tiên Bảo vệ & Làm sáng đều màu",
    summary:
      "Chống nắng phổ rộng UVA/UVB mỗi ngày là chìa khóa quan trọng nhất để giữ da đều màu và rạng rỡ.",
    tip: "Kết hợp chống nắng SPF 50+ PA++++ buổi sáng với tinh chất Vitamin C hoặc Niacinamide.",
  },
  "mun-viem": {
    title: "Da thiên về Mụn & Dầu thừa",
    summary: "Ưu tiên sản phẩm không gây bít tắc lỗ chân lông (Non-comedogenic).",
    tip: "Làm sạch dịu nhẹ và tránh chà xát mạnh.",
  },
  "nam-da-dau": { title: "Da đầu nhạy cảm", summary: "", tip: "" },
  "nam-tay": { title: "Da tay nhạy cảm", summary: "", tip: "" },
  "nut-ne-got-chan": { title: "Da chân khô", summary: "", tip: "" },
  "viem-da-co-dia": { title: "Da cơ địa nhạy cảm", summary: "", tip: "" },
};

const FAQ_ITEMS = [
  {
    q: "Mỹ phẩm chỉ dùng cho da dầu có dùng cho da khô được không?",
    a: "Thường là KHÔNG nên. Sản phẩm cho da dầu hay chứa chất kiềm dầu mạnh, cồn khô hoặc acid tẩy da chết (BHA) dễ làm da khô bị căng rát, bong tróc và tổn thương hàng rào ẩm. Tuy nhiên, các sản phẩm cấp ẩm nền nước nhẹ (như serum Hyaluronic Acid, B5, nước tẩy trang dịu nhẹ) thì hầu hết mọi loại da đều dùng chung được.",
  },
  {
    q: "Dưỡng môi nào phù hợp cho môi khô nứt, và khi nào nên chọn son dưỡng có màu?",
    a: "Nếu môi đang khô nứt nẻ nặng hoặc dùng dưỡng ban đêm, ưu tiên son dưỡng không màu giàu chất khóa ẩm như Petrolatum, Dầu dừa ép lạnh hoặc Shea Butter (nam và nữ đều dùng thoải mái). Ban ngày đi học/đi làm muốn mặt tươi tắn mà không cần đánh son lì gây khô, bạn chọn son dưỡng có màu nhẹ (tinted lip balm) như Vaseline Rosy Lips.",
  },
  {
    q: "Chọn nước tẩy trang như thế nào theo nhu cầu hằng ngày?",
    a: "Nếu chỉ dùng kem chống nắng và tiếp xúc bụi mịn hằng ngày: chọn nước tẩy trang Micellar không cồn, không hương liệu để lau êm dịu, không cay mắt. Nếu thường xuyên trang điểm đậm hoặc dùng mascara chống nước: chọn nước tẩy trang 2 lớp (dầu–nước) hoặc dầu tẩy trang để hòa tan nhanh mà không cần chà xát làm đỏ da.",
  },
  {
    q: "Kem chống nắng thuần vật lý hay hóa học tốt hơn?",
    a: "Không có loại nào tốt tuyệt đối cho mọi người — loại tốt nhất là loại bạn thấy dễ chịu để bôi đủ lượng mỗi ngày. Da nhạy cảm, dễ cay mắt hoặc mẹ bầu thường hợp thuần vật lý (Zinc Oxide). Da dầu hoặc hay hoạt động ngoài trời lại chuộng dạng sữa lỏng màng lọc thế hệ mới vì thấm nhanh, ít nâng tông và bền bỉ hơn.",
  },
];

export function SkinQuizAndFaq({ onJumpToEveryday }: SkinQuizAndFaqProps) {
  const [answers, setAnswers] = useState<Record<string, ConditionId>>({});
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const answeredCount = Object.keys(answers).length;
  const isQuizDone = answeredCount === QUIZ_QUESTIONS.length;

  const detectedSkinType: ConditionId | null = isQuizDone
    ? (() => {
        const counts: Record<string, number> = {};
        for (const tag of Object.values(answers)) {
          counts[tag] = (counts[tag] || 0) + 1;
        }
        const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
        return (sorted[0]?.[0] as ConditionId) || "da-nhay-cam";
      })()
    : null;

  const resultInfo = detectedSkinType ? SKIN_TYPE_RESULT[detectedSkinType] : null;

  return (
    <div className="space-y-8">
      {/* 1. Quick 3-Question Skin Type Quiz */}
      <section className="rounded-3xl border border-[#dceee6] bg-white p-6 sm:p-8 shadow-2xs space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <MascotAvatar mascotId="ca-sau" size="sm" />
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#f07b62]">
                Trắc nghiệm 20 giây
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-[#1e293b]">
                Tôi thuộc loại da gì?
              </h2>
            </div>
          </div>

          {answeredCount > 0 && (
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#1e293b] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Làm lại
            </button>
          )}
        </div>

        <div className="space-y-5">
          {QUIZ_QUESTIONS.map((q, qIdx) => (
            <div key={q.id} className="space-y-2.5">
              <p className="text-sm font-bold text-[#1e293b]">
                {qIdx + 1}. {q.question}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((opt) => {
                  const selected = answers[q.id] === opt.tag &&
                    // Handle duplicate tag options cleanly via index match if needed
                    answers[q.id] === opt.tag;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [q.id]: opt.tag }))
                      }
                      className={`rounded-2xl border px-4 py-3 text-left text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                        selected
                          ? "border-[#1e293b] bg-[#1e293b] text-white"
                          : "border-[#dceee6] bg-[#f2fbf7]/60 text-slate-700 hover:border-[#1e293b]/40 hover:bg-white"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {resultInfo && detectedSkinType && (
          <div className="rounded-2xl border border-[#cde8dc] bg-[#f2fbf7] p-5 space-y-3">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#1e293b] border border-[#dceee6]">
              <Sparkles className="h-3.5 w-3.5 text-[#f07b62]" />
              Kết quả nhận diện loại da
            </div>
            <h3 className="text-lg font-bold text-[#1e293b]">
              {resultInfo.title}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {resultInfo.summary}
            </p>
            <p className="text-xs text-slate-600 bg-white rounded-xl px-3.5 py-2.5 border border-[#dceee6]">
              <strong>Gợi ý chọn đồ:</strong> {resultInfo.tip}
            </p>
            <button
              type="button"
              onClick={() => onJumpToEveryday(detectedSkinType)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#1e293b] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#334155] transition-colors cursor-pointer"
            >
              Xem ngay mỹ phẩm hằng ngày hợp với loại da này
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </section>

      {/* 2. Common Skincare Q&A */}
      <section className="rounded-3xl border border-[#dceee6] bg-white p-6 sm:p-8 shadow-2xs space-y-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#244855]">
            Câu hỏi thường gặp
          </span>
          <h2 className="mt-0.5 text-lg sm:text-xl font-bold text-[#1e293b]">
            Giải đáp nhanh về mỹ phẩm &amp; chăm sóc da hằng ngày
          </h2>
        </div>

        <div className="divide-y divide-slate-100">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={item.q} className="py-3.5">
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <span className="text-sm font-bold text-[#1e293b]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-400 shrink-0 transition-transform ${
                      isOpen ? "rotate-180 text-[#1e293b]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed pr-6">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
