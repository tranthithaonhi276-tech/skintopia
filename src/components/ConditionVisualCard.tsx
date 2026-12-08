import { ConditionId } from "@/types/derma";

interface ConditionVisualCardProps {
  conditionId: ConditionId;
}

/**
 * Minh họa trực quan các dấu hiệu đặc trưng của từng tình trạng da (dịu mắt, chuẩn y khoa, dễ đối chiếu).
 * Dễ dàng thay thế hoặc bổ sung ảnh lâm sàng thực tế sau này.
 */
export function ConditionVisualCard({ conditionId }: ConditionVisualCardProps) {
  switch (conditionId) {
    case "mun-viem":
      return (
        <svg viewBox="0 0 240 130" className="w-full h-32 rounded-xl bg-rose-50/70 border border-rose-100">
          <rect width="240" height="130" fill="#fff5f5" />
          {/* Skin contour */}
          <ellipse cx="120" cy="70" rx="74" ry="48" fill="#fde2d2" stroke="#f5c2a8" strokeWidth="2" />
          {/* Inflamed acne papules/pustules */}
          <circle cx="92" cy="58" r="8" fill="#fca5a5" opacity="0.7" />
          <circle cx="92" cy="58" r="4" fill="#ef4444" />
          <circle cx="92" cy="57" r="1.5" fill="#fef3c7" />
          <circle cx="145" cy="74" r="9" fill="#fca5a5" opacity="0.7" />
          <circle cx="145" cy="74" r="4.5" fill="#dc2626" />
          <circle cx="145" cy="73" r="1.6" fill="#fef3c7" />
          <circle cx="118" cy="88" r="6.5" fill="#fca5a5" opacity="0.65" />
          <circle cx="118" cy="88" r="3" fill="#ef4444" />
          <text x="120" y="122" textAnchor="middle" fontSize="10" fill="#9f1239" fontWeight="600">
            Nốt mụn sưng đỏ · Có thể kèm đầu trắng
          </text>
        </svg>
      );

    case "da-dau":
      return (
        <svg viewBox="0 0 240 130" className="w-full h-32 rounded-xl bg-amber-50/60 border border-amber-100">
          <rect width="240" height="130" fill="#fffbeb" />
          <ellipse cx="120" cy="66" rx="68" ry="48" fill="#fce4cf" stroke="#f3c5a2" strokeWidth="2" />
          {/* T-zone shine highlight */}
          <path d="M85 45 H155 V58 H130 V92 H110 V58 H85 Z" fill="#fde68a" opacity="0.65" />
          {/* Shine droplets */}
          <circle cx="105" cy="51" r="2.5" fill="#d97706" opacity="0.6" />
          <circle cx="135" cy="51" r="2.5" fill="#d97706" opacity="0.6" />
          <circle cx="120" cy="75" r="3" fill="#d97706" opacity="0.6" />
          <text x="120" y="122" textAnchor="middle" fontSize="10" fill="#92400e" fontWeight="600">
            Bóng dầu vùng chữ T · Lỗ chân lông rõ
          </text>
        </svg>
      );

    case "da-kho":
      return (
        <svg viewBox="0 0 240 130" className="w-full h-32 rounded-xl bg-sky-50/70 border border-sky-100">
          <rect width="240" height="130" fill="#f0f9ff" />
          <rect x="42" y="20" width="156" height="84" rx="18" fill="#fae5d3" stroke="#e2c2a8" strokeWidth="2" />
          {/* Dry flaking texture lines */}
          <path d="M68 48 L84 44 L96 54 M102 68 L120 62 L134 72 M148 46 L166 52 L176 44" stroke="#94a3b8" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <path d="M74 82 L94 78 L108 86 M136 86 L156 79 L172 86" stroke="#94a3b8" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          {/* Tiny white dry flakes */}
          <polygon points="88,52 93,49 95,55" fill="#ffffff" />
          <polygon points="124,64 130,61 131,68" fill="#ffffff" />
          <polygon points="154,54 160,51 161,57" fill="#ffffff" />
          <text x="120" y="122" textAnchor="middle" fontSize="10" fill="#0369a1" fontWeight="600">
            Bề mặt căng khô · Có vảy bong nhỏ
          </text>
        </svg>
      );

    case "tham-nam":
      return (
        <svg viewBox="0 0 240 130" className="w-full h-32 rounded-xl bg-orange-50/70 border border-orange-100">
          <rect width="240" height="130" fill="#fff7ed" />
          <ellipse cx="120" cy="66" rx="70" ry="46" fill="#fbe2ce" stroke="#e8be9e" strokeWidth="2" />
          {/* Pigmentation patches on cheeks */}
          <ellipse cx="86" cy="70" rx="18" ry="10" fill="#b45309" opacity="0.32" />
          <ellipse cx="154" cy="70" rx="18" ry="10" fill="#b45309" opacity="0.32" />
          <circle cx="80" cy="68" r="3" fill="#92400e" opacity="0.55" />
          <circle cx="94" cy="74" r="2.5" fill="#92400e" opacity="0.55" />
          <circle cx="150" cy="68" r="3" fill="#92400e" opacity="0.55" />
          <circle cx="160" cy="74" r="2.5" fill="#92400e" opacity="0.55" />
          <text x="120" y="122" textAnchor="middle" fontSize="10" fill="#9a3412" fontWeight="600">
            Đốm nâu / Mảng sạm không đều màu
          </text>
        </svg>
      );

    case "da-nhay-cam":
      return (
        <svg viewBox="0 0 240 130" className="w-full h-32 rounded-xl bg-pink-50/70 border border-pink-100">
          <rect width="240" height="130" fill="#fdf2f8" />
          <ellipse cx="120" cy="66" rx="70" ry="46" fill="#fde6d8" stroke="#f4c7b0" strokeWidth="2" />
          {/* Diffuse redness on cheeks */}
          <ellipse cx="88" cy="72" rx="22" ry="14" fill="#fb7185" opacity="0.38" />
          <ellipse cx="152" cy="72" rx="22" ry="14" fill="#fb7185" opacity="0.38" />
          <text x="120" y="122" textAnchor="middle" fontSize="10" fill="#9d174d" fontWeight="600">
            Ửng đỏ lan tỏa · Dễ châm chích nóng rát
          </text>
        </svg>
      );

    case "nam-da-dau":
      return (
        <svg viewBox="0 0 240 130" className="w-full h-32 rounded-xl bg-indigo-50/70 border border-indigo-100">
          <rect width="240" height="130" fill="#eef2ff" />
          {/* Scalp & hair parting */}
          <path d="M50 96 C50 38, 190 38, 190 96" fill="#334155" />
          <path d="M112 40 L120 96 L128 40 Z" fill="#fde2d2" />
          {/* Redness & white flaking scales along hair parting */}
          <ellipse cx="120" cy="66" rx="11" ry="20" fill="#fda4af" opacity="0.55" />
          <ellipse cx="116" cy="54" rx="5" ry="3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.8" />
          <ellipse cx="124" cy="66" rx="6" ry="3.5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.8" />
          <ellipse cx="118" cy="79" rx="5.5" ry="3" fill="#fef3c7" stroke="#cbd5e1" strokeWidth="0.8" />
          <text x="120" y="122" textAnchor="middle" fontSize="10" fill="#3730a3" fontWeight="600">
            Vảy gàu mảng bám chân tóc · Ngứa đỏ da đầu
          </text>
        </svg>
      );

    case "nam-tay":
      return (
        <svg viewBox="0 0 240 130" className="w-full h-32 rounded-xl bg-amber-50/70 border border-amber-100">
          <rect width="240" height="130" fill="#fffbeb" />
          {/* Stylized palm & fingers */}
          <rect x="86" y="48" width="68" height="52" rx="18" fill="#fbdcc8" stroke="#e4b596" strokeWidth="2" />
          <rect x="88" y="22" width="12" height="34" rx="6" fill="#fbdcc8" stroke="#e4b596" strokeWidth="1.8" />
          <rect x="105" y="16" width="12" height="38" rx="6" fill="#fbdcc8" stroke="#e4b596" strokeWidth="1.8" />
          <rect x="122" y="18" width="12" height="36" rx="6" fill="#fbdcc8" stroke="#e4b596" strokeWidth="1.8" />
          <rect x="139" y="26" width="11" height="30" rx="5.5" fill="#fbdcc8" stroke="#e4b596" strokeWidth="1.8" />
          {/* Deep small vesicles & peeling at finger edges/palm */}
          <circle cx="103" cy="54" r="3" fill="#ffffff" stroke="#f59e0b" strokeWidth="1.2" />
          <circle cx="109" cy="60" r="2.5" fill="#ffffff" stroke="#f59e0b" strokeWidth="1.2" />
          <circle cx="120" cy="54" r="2.8" fill="#ffffff" stroke="#f59e0b" strokeWidth="1.2" />
          <path d="M112 74 Q122 68 134 76" stroke="#d97706" strokeWidth="1.6" fill="none" strokeDasharray="3 2" />
          <text x="120" y="122" textAnchor="middle" fontSize="10" fill="#92400e" fontWeight="600">
            Mụn nước sâu kẽ/lòng bàn tay · Bong khô ngứa
          </text>
        </svg>
      );

    case "nut-ne-got-chan":
      return (
        <svg viewBox="0 0 240 130" className="w-full h-32 rounded-xl bg-teal-50/70 border border-teal-100">
          <rect width="240" height="130" fill="#f0fdfa" />
          {/* Heel contour */}
          <path d="M72 96 C72 44, 102 28, 128 28 C156 28, 174 52, 174 96 Z" fill="#f9d8c2" stroke="#dfae8f" strokeWidth="2" />
          {/* Thickened heel rim */}
          <path d="M84 88 C94 96, 148 96, 162 86" stroke="#fde68a" strokeWidth="10" strokeLinecap="round" fill="none" opacity="0.85" />
          {/* Cracks */}
          <path d="M100 84 L106 95 M120 82 L122 96 M140 83 L135 95 M152 82 L156 91" stroke="#b45309" strokeWidth="1.8" strokeLinecap="round" />
          <text x="120" y="122" textAnchor="middle" fontSize="10" fill="#115e59" fontWeight="600">
            Viền gót dày sừng khô trắng · Có khe nứt
          </text>
        </svg>
      );

    case "viem-da-co-dia":
    default:
      return (
        <svg viewBox="0 0 240 130" className="w-full h-32 rounded-xl bg-rose-50/60 border border-rose-100">
          <rect width="240" height="130" fill="#fff1f2" />
          <rect x="44" y="20" width="152" height="84" rx="20" fill="#fde2d2" stroke="#e9bca2" strokeWidth="2" />
          {/* Eczema red dry scaly patch */}
          <ellipse cx="120" cy="62" rx="44" ry="24" fill="#fda4af" opacity="0.55" />
          <ellipse cx="120" cy="62" rx="34" ry="17" fill="#fb7185" opacity="0.35" />
          <path d="M98 58 L110 54 L120 62 L134 56 L144 64" stroke="#be123c" strokeWidth="1.4" fill="none" strokeDasharray="3 2" />
          <text x="120" y="122" textAnchor="middle" fontSize="10" fill="#9f1239" fontWeight="600">
            Mảng da khô đỏ sần sùi · Ngứa nhiều dễ tái phát
          </text>
        </svg>
      );
  }
}
