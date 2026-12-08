"use client";

import { useEffect } from "react";
import {
  X,
  MapPin,
  ShieldCheck,
  Star,
  CheckCircle2,
  AlertTriangle,
  ThumbsUp,
  ThumbsDown,
  FlaskConical,
  BadgeCheck,
  MessageSquareText,
} from "lucide-react";
import { RankedProduct } from "@/types/derma";
import { formatVND } from "@/lib/format";
import { ProductVisual } from "@/components/ProductVisual";
import { CONDITION_MAP } from "@/data/conditions";

interface ProductDetailModalProps {
  product: RankedProduct | null;
  onClose: () => void;
}

export function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const { trustScore } = product;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Chi tiết sản phẩm ${product.name}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-xs p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-slate-100 bg-white/95 backdrop-blur-md px-5 py-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-teal-700 uppercase tracking-wide">
              {product.brand} · {product.categoryLabel}
            </p>
            <h2 className="truncate text-lg font-bold text-slate-900">
              {product.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ chi tiết"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-6">
          {/* Top Overview */}
          <div className="flex flex-col sm:flex-row gap-4 items-start">
            <ProductVisual
              category={product.category}
              brand={product.brand}
              volume={product.volume}
              compact
            />

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                {product.badges.map((badge) => (
                  <span
                    key={badge.type}
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      badge.type === "best-match"
                        ? "bg-teal-600 text-white"
                        : badge.type === "high-trust"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-sky-50 text-sky-700 border border-sky-200"
                    }`}
                  >
                    {badge.label}
                  </span>
                ))}
              </div>

              <div className="mt-2.5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="text-2xl font-bold text-teal-700">
                  {formatVND(product.price)}
                </span>
                <span className="text-xs text-slate-500">
                  Dung tích: <strong className="text-slate-700">{product.volume}</strong>
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                  <MapPin className="h-3.5 w-3.5 text-teal-600" />
                  Xuất xứ: <strong className="text-slate-700">{product.origin}</strong>
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {product.suitableConditions.map((cid) => (
                  <span
                    key={cid}
                    className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                  >
                    Phù hợp: {CONDITION_MAP[cid]?.shortLabel ?? cid}
                  </span>
                ))}
              </div>

              {product.fitReason && (
                <div className="mt-3 rounded-xl bg-teal-50/70 border border-teal-100 px-3.5 py-2.5 text-xs text-teal-950 leading-relaxed">
                  <strong className="text-teal-700">Lý do DermaAI gợi ý: </strong>
                  {product.fitReason}
                </div>
              )}
            </div>
          </div>

          {/* Ingredient Analysis Section */}
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4 sm:p-5 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <FlaskConical className="h-4 w-4 text-teal-600" />
              Phân tích bảng thành phần &amp; Hoạt chất chính
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {product.keyIngredients.map((ing, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-white border border-teal-100 p-3"
                >
                  <p className="text-xs font-bold text-teal-800">{ing.name}</p>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    {ing.benefit}
                  </p>
                </div>
              ))}
            </div>

            {/* Warnings */}
            {product.warnings.length > 0 && (
              <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3.5">
                <p className="text-xs font-bold text-amber-900 flex items-center gap-1.5 mb-1.5">
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                  Thành phần &amp; Lưu ý quan trọng trước khi dùng
                </p>
                <ul className="space-y-1 text-xs text-amber-900 list-disc pl-4">
                  {product.warnings.map((w, idx) => (
                    <li key={idx}>{w}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Full INCI */}
            <div>
              <p className="text-xs font-semibold text-slate-700 mb-1.5">
                Bảng thành phần đầy đủ (INCI):
              </p>
              <p className="rounded-xl bg-white border border-slate-200/80 p-3 text-xs text-slate-600 leading-relaxed font-mono">
                {product.fullIngredients}
              </p>
            </div>
          </div>

          {/* Trust Score & Rating Chart */}
          <div className="rounded-2xl border border-teal-100 bg-teal-50/35 p-4 sm:p-5">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-4">
              <ShieldCheck className="h-4 w-4 text-teal-600" />
              Chỉ số độ tin cậy (Trust Score) &amp; Tổng hợp đánh giá
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              {/* Score Box */}
              <div className="md:col-span-5 rounded-2xl bg-white border border-teal-100 p-4 text-center shadow-xs">
                <div className="text-4xl font-extrabold text-teal-700">
                  {trustScore.score}%
                </div>
                <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 border border-emerald-200">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {trustScore.level}
                </div>
                <div className="mt-3 flex items-center justify-center gap-3 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {trustScore.averageRating}/5
                  </span>
                  <span>·</span>
                  <span>{trustScore.reviewCount} đánh giá</span>
                </div>
                <p className="mt-1.5 text-[11px] text-slate-500">
                  {trustScore.verifiedCount}/{trustScore.reviewCount} người mua đã xác minh ({trustScore.verifiedRatio}%)
                </p>
              </div>

              {/* Distribution Bars */}
              <div className="md:col-span-7 space-y-2">
                {trustScore.ratingDistribution.map((row) => (
                  <div key={row.stars} className="flex items-center gap-2.5 text-xs">
                    <span className="w-10 font-medium text-slate-700 flex items-center gap-0.5">
                      {row.stars}
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    </span>
                    <div className="flex-1 h-2.5 rounded-full bg-white border border-slate-200/70 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-teal-600 transition-all"
                        style={{ width: `${row.percentage}%` }}
                      />
                    </div>
                    <span className="w-10 text-right text-slate-500 font-medium">
                      {row.count} ({row.percentage}%)
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pros & Cons */}
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl bg-white border border-emerald-100 p-3.5">
                <p className="text-xs font-bold text-emerald-800 flex items-center gap-1.5 mb-2">
                  <ThumbsUp className="h-3.5 w-3.5 text-emerald-600" />
                  Ưu điểm nổi bật từ feedback
                </p>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  {product.prosSummary.map((pro, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-white border border-rose-100 p-3.5">
                <p className="text-xs font-bold text-rose-800 flex items-center gap-1.5 mb-2">
                  <ThumbsDown className="h-3.5 w-3.5 text-rose-500" />
                  Nhược điểm cần cân nhắc
                </p>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  {product.consSummary.map((con, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-rose-400 shrink-0" />
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* All Customer Reviews */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-3">
              <MessageSquareText className="h-4 w-4 text-teal-600" />
              Đánh giá thực tế từ khách hàng ({product.reviews.length})
            </h3>
            <div className="space-y-3">
              {product.reviews.map((review) => (
                <div
                  key={review.id}
                  className="rounded-2xl border border-slate-200/80 bg-white p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-slate-900">
                        {review.author}
                      </span>
                      <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-medium text-teal-800 border border-teal-100">
                        {review.skinCondition}
                      </span>
                      {review.verifiedPurchase && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                          <BadgeCheck className="h-3.5 w-3.5" />
                          Đã mua hàng
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-slate-400">{review.date}</span>
                  </div>

                  <div className="mt-1.5 flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${
                          i < review.rating
                            ? "fill-amber-400 text-amber-400"
                            : "text-slate-200"
                        }`}
                      />
                    ))}
                  </div>

                  <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                    {review.comment}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
