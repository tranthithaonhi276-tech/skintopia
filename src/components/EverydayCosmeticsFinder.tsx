"use client";

import { useMemo, useState } from "react";
import { PRODUCTS } from "@/data/products";
import { calculateTrustScore } from "@/lib/trustScore";
import { formatVND } from "@/lib/format";
import { ConditionId, ProductCategory, RankedProduct } from "@/types/derma";
import { MascotAvatar } from "@/components/MascotAvatar";
import { ProductCard } from "@/components/ProductCard";
import { useCart } from "@/context/CartContext";

interface EverydayCosmeticsFinderProps {
  initialCategory?: ProductCategory | "all";
  initialSkinType?: ConditionId | "all";
  onSelectProduct: (product: RankedProduct) => void;
}

const EVERYDAY_CATEGORIES: { id: ProductCategory | "all"; label: string }[] = [
  { id: "all", label: "Tất cả món hằng ngày" },
  { id: "kem-chong-nang", label: "Kem chống nắng" },
  { id: "nuoc-tay-trang", label: "Nước tẩy trang" },
  { id: "duong-moi", label: "Dưỡng môi / Có màu" },
  { id: "sua-rua-mat", label: "Sữa rửa mặt" },
  { id: "kem-duong-phuc-hoi", label: "Kem dưỡng ẩm" },
];

const SKIN_TYPE_FILTERS: { id: ConditionId | "all"; label: string }[] = [
  { id: "all", label: "Mọi loại da" },
  { id: "da-dau", label: "Da dầu / Mụn" },
  { id: "da-kho", label: "Da khô / Môi khô" },
  { id: "da-nhay-cam", label: "Da nhạy cảm" },
  { id: "tham-nam", label: "Thâm sạm / Cần sáng da" },
];

const BUDGET_PRESETS = [
  { id: "all", label: "Tất cả", min: 0, max: 2000000 },
  { id: "budget", label: "Dưới 200k", min: 0, max: 200000 },
  { id: "mid", label: "200k – 500k", min: 200000, max: 500000 },
  { id: "premium", label: "Trên 500k", min: 500000, max: 2000000 },
];

const EVERYDAY_CAT_SET = new Set<ProductCategory>([
  "kem-chong-nang",
  "nuoc-tay-trang",
  "duong-moi",
  "sua-rua-mat",
  "kem-duong-phuc-hoi",
  "serum-dac-tri",
]);

export function EverydayCosmeticsFinder({
  initialCategory = "all",
  initialSkinType = "all",
  onSelectProduct,
}: EverydayCosmeticsFinderProps) {
  const { addToCart } = useCart();

  const [category, setCategory] = useState<ProductCategory | "all">(initialCategory);
  const [skinType, setSkinType] = useState<ConditionId | "all">(initialSkinType);
  const [budgetPreset, setBudgetPreset] = useState<string>("all");
  const [maxPrice, setMaxPrice] = useState<number>(2000000);
  const [minPrice, setMinPrice] = useState<number>(0);
  const [customInput, setCustomInput] = useState("");

  const rankedItems = useMemo<RankedProduct[]>(() => {
    return PRODUCTS.filter((p) => EVERYDAY_CAT_SET.has(p.category))
      .filter((p) => (category === "all" ? true : p.category === category))
      .filter((p) =>
        skinType === "all" ? true : p.suitableConditions.includes(skinType)
      )
      .filter((p) => p.price >= minPrice && p.price <= maxPrice)
      .map((p) => {
        const trustScore = calculateTrustScore(p.reviews);
        const badges: RankedProduct["badges"] = [];
        if (trustScore.score >= 85) {
          badges.push({ type: "high-trust", label: "Độ tin cậy cao" });
        }
        badges.push({ type: "in-budget", label: "Phù hợp ngân sách" });

        return {
          ...p,
          trustScore,
          matchScore: Math.min(98, 78 + Math.round(trustScore.score * 0.2)),
          matchedConditions:
            skinType === "all" ? p.suitableConditions : [skinType],
          matchedIngredients: p.keyIngredients.map((k) => k.name),
          fitReason: `${p.categoryLabel}, nổi bật với ${p.keyIngredients[0]?.name || "bảng thành phần dịu nhẹ"}.`,
          inBudget: true,
          badges,
        };
      })
      .sort((a, b) => b.trustScore.score - a.trustScore.score);
  }, [category, skinType, minPrice, maxPrice]);

  return (
    <div className="space-y-6">
      {/* Compact Filter Card */}
      <section className="rounded-3xl border border-[#dceee6] bg-white p-6 sm:p-7 shadow-2xs space-y-5">
        <div className="flex items-center gap-3">
          <MascotAvatar mascotId="ca-map" size="sm" />
          <div>
            <h2 className="text-lg font-bold text-[#1e293b]">
              Chọn nhanh mỹ phẩm hằng ngày theo túi tiền
            </h2>
            <p className="text-xs text-slate-500">
              Cá Mập tự động quy đổi giá trên mỗi 10ml/10g và xếp hạng theo điểm Trust Score khách quan.
            </p>
          </div>
        </div>

        {/* Category pills */}
        <div className="space-y-2">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">
            Bạn đang tìm món gì?
          </p>
          <div className="flex flex-wrap gap-2">
            {EVERYDAY_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategory(c.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  category === c.id
                    ? "bg-[#1e293b] text-white"
                    : "bg-[#f2fbf7] text-slate-700 border border-[#dceee6] hover:border-[#1e293b]/40"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skin type pills */}
        <div className="space-y-2">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">
            Loại da của bạn
          </p>
          <div className="flex flex-wrap gap-2">
            {SKIN_TYPE_FILTERS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSkinType(s.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  skinType === s.id
                    ? "bg-[#244855] text-white"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-[#244855]"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Budget presets + direct input (no slider) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-2">
            {BUDGET_PRESETS.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => {
                  setBudgetPreset(b.id);
                  setMinPrice(b.min);
                  setMaxPrice(b.max);
                  setCustomInput("");
                }}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  budgetPreset === b.id
                    ? "bg-[#f07b62] text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>

          <div className="relative sm:w-52">
            <input
              type="text"
              inputMode="numeric"
              value={customInput}
              onChange={(e) => {
                const digits = e.target.value.replace(/\D/g, "");
                setCustomInput(digits);
                const val = Number(digits);
                if (val > 0) {
                  setBudgetPreset("custom");
                  setMinPrice(0);
                  setMaxPrice(val);
                } else {
                  setBudgetPreset("all");
                  setMinPrice(0);
                  setMaxPrice(2000000);
                }
              }}
              placeholder="Hoặc nhập giá tối đa..."
              className="w-full rounded-xl border border-slate-200 bg-[#f2fbf7]/50 pl-3 pr-11 py-2 text-xs font-semibold text-[#1e293b] placeholder:text-slate-400 focus:border-[#1e293b] focus:bg-white focus:outline-none"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-semibold text-slate-400">
              VNĐ
            </span>
          </div>
        </div>
      </section>

      {/* Results Grid */}
      {rankedItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {rankedItems.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-[#dceee6] bg-white p-8 text-center space-y-3">
          <p className="text-sm font-semibold text-[#1e293b]">
            Chưa có sản phẩm nào trong khoảng {formatVND(minPrice)} – {formatVND(maxPrice)} cho bộ lọc này.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setSkinType("all");
              setBudgetPreset("all");
              setMinPrice(0);
              setMaxPrice(2000000);
              setCustomInput("");
            }}
            className="rounded-xl bg-[#1e293b] px-4 py-2 text-xs font-bold text-white hover:bg-[#334155] cursor-pointer"
          >
            Xem toàn bộ sản phẩm hằng ngày
          </button>
        </div>
      )}
    </div>
  );
}
