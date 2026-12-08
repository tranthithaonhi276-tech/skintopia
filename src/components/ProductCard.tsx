"use client";

import {
  Star,
  ShieldCheck,
  Check,
  MapPin,
  ChevronRight,
  Plus,
  ShoppingCart,
  Stethoscope,
  Tag,
} from "lucide-react";
import { RankedProduct } from "@/types/derma";
import { formatVND, formatPricePer10Unit } from "@/lib/format";
import { ProductVisual } from "@/components/ProductVisual";

interface ProductCardProps {
  product: RankedProduct;
  onSelect: (product: RankedProduct) => void;
  inRoutine?: boolean;
  onToggleRoutine?: (product: RankedProduct) => void;
  onAddToCart?: (product: RankedProduct) => void;
  hideCartForMedical?: boolean;
}

export function ProductCard({
  product,
  onSelect,
  inRoutine = false,
  onToggleRoutine,
  onAddToCart,
  hideCartForMedical = false,
}: ProductCardProps) {
  const { trustScore } = product;

  const trustColor =
    trustScore.score >= 85
      ? "text-emerald-700 bg-emerald-50 border-emerald-200"
      : trustScore.score >= 70
      ? "text-teal-700 bg-teal-50 border-teal-200"
      : "text-amber-700 bg-amber-50 border-amber-200";

  return (
    <article
      onClick={() => onSelect(product)}
      className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs transition-all hover:border-teal-300 hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
    >
      <div>
        <ProductVisual
          category={product.category}
          brand={product.brand}
          volume={product.volume}
        />

        {/* Badges */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {product.badges.map((badge) => {
            const badgeStyle =
              badge.type === "best-match"
                ? "bg-teal-600 text-white"
                : badge.type === "high-trust"
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-sky-50 text-sky-700 border border-sky-200";
            return (
              <span
                key={badge.type}
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badgeStyle}`}
              >
                {badge.label}
              </span>
            );
          })}
        </div>

        {/* Title & Origin */}
        <div className="mt-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-teal-700">
            {product.categoryLabel}
          </p>
          <h3 className="mt-1 text-base font-bold text-slate-900 group-hover:text-teal-700 transition-colors line-clamp-2">
            {product.name}
          </h3>
          <div className="mt-1.5 flex items-center justify-between text-xs text-slate-500">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-slate-400" />
              Xuất xứ: {product.origin}
            </span>
            <span className="text-base font-bold text-slate-900">
              {formatVND(product.price)}
            </span>
          </div>
          <div className="mt-1 flex items-center justify-end">
            <span className="inline-flex items-center gap-1 rounded-md bg-sky-50 border border-sky-200/70 px-2 py-0.5 text-[11px] font-semibold text-sky-800">
              <Tag className="h-3 w-3 text-sky-600" />
              Quy đổi: {formatPricePer10Unit(product.price, product.volume)}
            </span>
          </div>
        </div>

        {/* Trust Score Bar */}
        <div className={`mt-3 rounded-xl border p-2.5 ${trustColor}`}>
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5" />
              Trust Score: {trustScore.score}%
            </span>
            <span className="inline-flex items-center gap-1 text-slate-700">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {trustScore.averageRating} ({trustScore.reviewCount})
            </span>
          </div>
          <div className="mt-1.5 h-1.5 w-full rounded-full bg-white/80 overflow-hidden">
            <div
              className="h-full rounded-full bg-teal-600 transition-all"
              style={{ width: `${trustScore.score}%` }}
            />
          </div>
          <p className="mt-1 text-[11px] opacity-85">
            {trustScore.level} · {trustScore.verifiedRatio}% người mua đã xác minh
          </p>
        </div>

        {/* Fit Reason from Cá Mập */}
        {product.fitReason && (
          <div className="mt-3 rounded-xl bg-sky-50/70 border border-sky-100 px-3 py-2 text-xs text-sky-950 leading-relaxed">
            <span className="font-semibold text-sky-800">Cá Mập đánh giá: </span>
            {product.fitReason}
          </div>
        )}

        {/* Quick Pros */}
        {product.prosSummary.length > 0 && (
          <ul className="mt-3 space-y-1">
            {product.prosSummary.slice(0, 2).map((pro, idx) => (
              <li
                key={idx}
                className="flex items-start gap-1.5 text-xs text-slate-600"
              >
                <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="line-clamp-2">{pro}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* CTA */}
      <div className="mt-4 space-y-2">
        {hideCartForMedical ? (
          <div className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50/80 px-3 py-2 text-[11px] font-semibold text-rose-700">
            <Stethoscope className="h-3.5 w-3.5" />
            Cần hỏi bác sĩ da liễu trước khi mua
          </div>
        ) : (
          onAddToCart && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(product);
              }}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-3 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-colors cursor-pointer shadow-2xs"
            >
              <ShoppingCart className="h-3.5 w-3.5" />
              Thêm vào giỏ hàng
            </button>
          )
        )}

        {onToggleRoutine && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleRoutine(product);
            }}
            className={`w-full inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              inRoutine
                ? "border-emerald-600 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                : "border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-800"
            }`}
          >
            {inRoutine ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Đang trong Combo kiểm tra
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                Thêm vào Combo kiểm tra
              </>
            )}
          </button>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(product);
          }}
          className="w-full inline-flex items-center justify-center gap-1 rounded-xl border border-teal-200 bg-teal-50/60 px-3 py-2 text-xs font-semibold text-teal-800 group-hover:bg-teal-600 group-hover:text-white group-hover:border-teal-600 transition-colors cursor-pointer"
        >
          Xem thành phần &amp; Feedback
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
}
