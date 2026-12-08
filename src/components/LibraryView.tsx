"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Search,
  Stethoscope,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  FlaskConical,
  ArrowRight,
} from "lucide-react";
import { SKIN_CONDITIONS } from "@/data/conditions";
import { normalizeVietnamese } from "@/lib/format";

type GroupFilter = "all" | "dermatology" | "facial";

export function LibraryView() {
  const [groupFilter, setGroupFilter] = useState<GroupFilter>("all");
  const [query, setQuery] = useState("");

  const filteredConditions = useMemo(() => {
    const normalizedQuery = normalizeVietnamese(query);

    return [...SKIN_CONDITIONS]
      .sort((a, b) => {
        // Ưu tiên hiển thị nhóm Bệnh da liễu thường gặp lên trước
        if (a.group !== b.group) return a.group === "dermatology" ? -1 : 1;
        return 0;
      })
      .filter((cond) => {
        if (groupFilter !== "all" && cond.group !== groupFilter) return false;
        if (!normalizedQuery) return true;

        const haystack = normalizeVietnamese(
          `${cond.name} ${cond.shortLabel} ${cond.summary} ${cond.symptoms.join(" ")} ${cond.keywords.join(" ")}`
        );
        return haystack.includes(normalizedQuery);
      });
  }, [groupFilter, query]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 space-y-8">
      {/* Header */}
      <section className="rounded-3xl bg-gradient-to-br from-teal-700 to-emerald-600 p-6 sm:p-8 text-white shadow-md">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-xs mb-3">
          <BookOpen className="h-3.5 w-3.5" />
          Cẩm nang tra cứu nhanh DermaAI
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          Thư viện Da liễu &amp; Chăm sóc Da Khoa học
        </h1>
        <p className="mt-2 text-sm text-teal-50 max-w-2xl leading-relaxed">
          Tra cứu nhanh dấu hiệu nhận biết, nguyên nhân, hoạt chất hỗ trợ và thời điểm cần thăm khám bác sĩ cho các vấn đề thường gặp: nấm da đầu, nấm tay/tổ đỉa, nứt nẻ gót chân, viêm da cơ địa và chăm sóc da mặt.
        </p>

        {/* Search & Filter Bar */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="h-4 w-4 text-teal-700 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm nhanh: nấm da đầu, tổ đỉa, nứt gót chân, chàm, mụn viêm..."
              className="w-full rounded-xl bg-white pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-white/60"
            />
          </div>

          <div className="flex items-center gap-1.5 bg-white/15 p-1 rounded-xl backdrop-blur-xs">
            {(
              [
                { id: "all", label: "Tất cả (9)" },
                { id: "dermatology", label: "Bệnh da liễu (4)" },
                { id: "facial", label: "Da mặt (5)" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setGroupFilter(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  groupFilter === tab.id
                    ? "bg-white text-teal-800 shadow-xs"
                    : "text-white/90 hover:bg-white/10"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Condition Cards */}
      {filteredConditions.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredConditions.map((cond) => (
            <article
              key={cond.id}
              className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs hover:border-teal-300 hover:shadow-md transition-all"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 mb-2">
                      {cond.group === "dermatology" ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                          <Stethoscope className="h-3 w-3" />
                          Bệnh da liễu thường gặp
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 border border-teal-200 px-2.5 py-0.5 text-[11px] font-semibold text-teal-800">
                          <Sparkles className="h-3 w-3" />
                          Chăm sóc da mặt
                        </span>
                      )}

                      {cond.isMedicalCondition && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 border border-rose-200 px-2.5 py-0.5 text-[11px] font-semibold text-rose-700">
                          <AlertTriangle className="h-3 w-3" />
                          Cần lưu ý y khoa
                        </span>
                      )}
                    </div>
                    <h2 className="text-lg font-bold text-slate-900">{cond.name}</h2>
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">{cond.summary}</p>

                {/* Symptoms */}
                <div className="rounded-2xl bg-slate-50 border border-slate-100 p-3.5">
                  <h3 className="text-xs font-bold uppercase tracking-wide text-slate-700 mb-2">
                    Dấu hiệu nhận biết
                  </h3>
                  <ul className="space-y-1 text-xs text-slate-600 list-disc pl-4">
                    {cond.symptoms.map((sym, idx) => (
                      <li key={idx}>{sym}</li>
                    ))}
                  </ul>
                </div>

                {/* Recommended Ingredients */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wide text-teal-800 flex items-center gap-1.5 mb-2">
                    <FlaskConical className="h-3.5 w-3.5 text-teal-600" />
                    Hoạt chất hỗ trợ tiêu biểu
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {cond.recommendedIngredients.map((ing, idx) => (
                      <span
                        key={idx}
                        className="rounded-lg bg-teal-50 border border-teal-100 px-2.5 py-1 text-xs font-medium text-teal-900"
                      >
                        {ing.name}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Care Tips */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wide text-emerald-800 flex items-center gap-1.5 mb-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    Lưu ý chăm sóc
                  </h3>
                  <ul className="space-y-1 text-xs text-slate-600">
                    {cond.careTips.map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* When to see doctor */}
                <div className="rounded-2xl bg-rose-50/70 border border-rose-100 p-3.5">
                  <h3 className="text-xs font-bold text-rose-900 flex items-center gap-1.5 mb-1">
                    <AlertTriangle className="h-3.5 w-3.5 text-rose-600" />
                    Khi nào nên đi khám bác sĩ da liễu?
                  </h3>
                  <ul className="space-y-1 text-xs text-rose-800 list-disc pl-4">
                    {cond.whenToSeeDoctor.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action CTA */}
              <Link
                href={`/?condition=${cond.id}`}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-teal-700 transition-colors"
              >
                Chẩn đoán &amp; tìm sản phẩm cho tình trạng này
                <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-sm font-semibold text-slate-700">
            Không tìm thấy bài viết da liễu khớp với từ khóa &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setGroupFilter("all");
            }}
            className="mt-3 rounded-xl bg-teal-50 px-4 py-2 text-xs font-semibold text-teal-700 hover:bg-teal-100 transition-colors cursor-pointer"
          >
            Xem toàn bộ thư viện
          </button>
        </div>
      )}
    </div>
  );
}
