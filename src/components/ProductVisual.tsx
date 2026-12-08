import { ProductCategory } from "@/types/derma";
import {
  Droplets,
  FlaskConical,
  ShieldPlus,
  Sparkles,
  Footprints,
  HeartHandshake,
  Sun,
  Waves,
  Smile,
} from "lucide-react";

interface ProductVisualProps {
  category: ProductCategory;
  brand: string;
  volume: string;
  compact?: boolean;
}

const CATEGORY_STYLE: Record<
  ProductCategory,
  {
    bg: string;
    accent: string;
    badgeBg: string;
    icon: typeof Droplets;
  }
> = {
  "sua-rua-mat": {
    bg: "from-sky-50 to-teal-50",
    accent: "text-sky-700",
    badgeBg: "bg-sky-100/80 text-sky-800",
    icon: Droplets,
  },
  "serum-dac-tri": {
    bg: "from-teal-50 to-emerald-50",
    accent: "text-teal-700",
    badgeBg: "bg-teal-100/80 text-teal-800",
    icon: FlaskConical,
  },
  "kem-duong-phuc-hoi": {
    bg: "from-cyan-50 to-sky-50",
    accent: "text-cyan-700",
    badgeBg: "bg-cyan-100/80 text-cyan-800",
    icon: Sparkles,
  },
  "dau-goi-nam": {
    bg: "from-indigo-50 to-teal-50",
    accent: "text-indigo-700",
    badgeBg: "bg-indigo-100/80 text-indigo-800",
    icon: ShieldPlus,
  },
  "kem-ho-tro-nam-viem-da": {
    bg: "from-emerald-50 to-teal-50",
    accent: "text-emerald-700",
    badgeBg: "bg-emerald-100/80 text-emerald-800",
    icon: HeartHandshake,
  },
  "kem-duong-got-chan": {
    bg: "from-amber-50/80 to-teal-50",
    accent: "text-amber-700",
    badgeBg: "bg-amber-100/80 text-amber-800",
    icon: Footprints,
  },
  "kem-chong-nang": {
    bg: "from-amber-50 to-orange-50/70",
    accent: "text-orange-600",
    badgeBg: "bg-orange-100/80 text-orange-800",
    icon: Sun,
  },
  "nuoc-tay-trang": {
    bg: "from-sky-50 to-cyan-50/80",
    accent: "text-sky-700",
    badgeBg: "bg-sky-100/80 text-sky-800",
    icon: Waves,
  },
  "duong-moi": {
    bg: "from-rose-50 to-pink-50/80",
    accent: "text-rose-600",
    badgeBg: "bg-rose-100/80 text-rose-800",
    icon: Smile,
  },
};

export function ProductVisual({
  category,
  brand,
  volume,
  compact = false,
}: ProductVisualProps) {
  const style = CATEGORY_STYLE[category];
  const Icon = style.icon;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${style.bg} border border-slate-200/70 flex flex-col items-center justify-center ${
        compact ? "h-24 w-24 shrink-0" : "h-36 w-full"
      }`}
    >
      {/* Subtle lab grid circles */}
      <div className="absolute -right-5 -top-5 h-20 w-20 rounded-full bg-white/50" />
      <div className="absolute -left-4 -bottom-4 h-16 w-16 rounded-full bg-white/40" />

      {/* Minimalist dermocosmetic bottle silhouette */}
      <div className="relative z-10 flex flex-col items-center">
        <div
          className={`flex items-center justify-center rounded-xl bg-white shadow-sm border border-white/90 ${
            compact ? "h-11 w-11" : "h-14 w-14"
          }`}
        >
          <Icon className={`${compact ? "h-5 w-5" : "h-7 w-7"} ${style.accent}`} />
        </div>
        {!compact && (
          <div className="mt-2.5 flex items-center gap-1.5">
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${style.badgeBg}`}
            >
              {brand}
            </span>
            <span className="rounded-full bg-white/80 px-2 py-0.5 text-[11px] font-medium text-slate-600 border border-slate-200/60">
              {volume}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
