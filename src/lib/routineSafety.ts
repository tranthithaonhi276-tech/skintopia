import { normalizeVietnamese } from "@/lib/format";
import { Product } from "@/types/derma";

export type ConflictSeverity = "danger" | "warning" | "info";

export interface RoutineConflict {
  id: string;
  severity: ConflictSeverity;
  title: string;
  description: string;
  recommendation: string;
  involvedProducts: string[];
}

export interface RoutineSafetyReport {
  status: "safe" | "caution" | "conflict";
  headline: string;
  summary: string;
  conflicts: RoutineConflict[];
  suggestedSchedule: {
    morning: string[];
    evening: string[];
    weeklyOrAsNeeded: string[];
  };
}

function getIngredientCorpus(product: Product): string {
  return normalizeVietnamese(
    `${product.name} ${product.keyIngredients.map((i) => i.name).join(" ")} ${product.fullIngredients}`
  );
}

/**
 * Kiểm tra tương tác hoạt chất, trùng lặp danh mục và nguy cơ quá tải hàng rào da
 * khi người dùng kết hợp nhiều sản phẩm cùng lúc.
 */
export function evaluateRoutineSafety(products: Product[]): RoutineSafetyReport {
  if (products.length === 0) {
    return {
      status: "safe",
      headline: "Chưa chọn sản phẩm vào lộ trình kiểm tra",
      summary:
        "Hãy chọn 1–3 sản phẩm bên dưới để Cá Mập kiểm tra xem dùng cùng lúc có gây xung đột hoạt chất hay quá tải da không.",
      conflicts: [],
      suggestedSchedule: { morning: [], evening: [], weeklyOrAsNeeded: [] },
    };
  }

  const conflicts: RoutineConflict[] = [];
  const corpora = products.map((p) => ({
    product: p,
    corpus: getIngredientCorpus(p),
  }));

  const hasBHA = corpora.filter(
    ({ corpus }) => corpus.includes("salicylic acid") || corpus.includes("bha")
  );
  const hasVitaminC = corpora.filter(
    ({ corpus }) => corpus.includes("ascorbic acid") || corpus.includes("vitamin c")
  );
  const hasHighNiacinamide = corpora.filter(
    ({ corpus }) => corpus.includes("niacinamide 10")
  );
  const hasAntiFungalShampoo = products.filter(
    (p) => p.category === "dau-goi-nam"
  );
  const hasFootCream = products.filter((p) => p.category === "kem-duong-got-chan");
  const hasFaceActives = products.filter((p) => p.category === "serum-dac-tri");

  // 1. Trùng lặp dầu gội kháng nấm (Ketoconazole + Selenium Sulfide)
  if (hasAntiFungalShampoo.length >= 2) {
    conflicts.push({
      id: "duplicate-antifungal-shampoo",
      severity: "danger",
      title: "Không nên dùng chồng nhiều dầu gội kháng nấm cùng lúc",
      description: `Bạn đang chọn ${hasAntiFungalShampoo.length} loại dầu gội trị nấm/gàu. Gội đồng thời nhiều hoạt chất kháng nấm dễ làm khô rát da đầu, gãy rụng tóc và kích ứng.`,
      recommendation:
        "Chỉ nên chọn 1 loại dầu gội kháng nấm duy nhất (2–3 lần/tuần), các ngày còn lại dùng dầu gội dịu nhẹ thông thường.",
      involvedProducts: hasAntiFungalShampoo.map((p) => p.name),
    });
  }

  // 2. Xung đột pH & nguy cơ kích ứng: BHA (Salicylic Acid) + Vitamin C tinh khiết (Ascorbic Acid)
  if (hasBHA.length > 0 && hasVitaminC.length > 0) {
    conflicts.push({
      id: "bha-vitc-irritation",
      severity: "warning",
      title: "Cảnh báo kích ứng khi dùng chung BHA và Vitamin C tinh khiết",
      description:
        "Cả Salicylic Acid (BHA) và Ascorbic Acid đều hoạt động ở pH thấp. Thoa chồng trong cùng một buổi rất dễ gây châm chích, đỏ rát và suy yếu hàng rào da.",
      recommendation:
        "Tách buổi rõ ràng: dùng Vitamin C vào buổi SÁNG (kèm kem chống nắng SPF 50+) và dùng BHA vào buổi TỐI (2–3 lần/tuần).",
      involvedProducts: [
        ...hasBHA.map((x) => x.product.name),
        ...hasVitaminC.map((x) => x.product.name),
      ],
    });
  }

  // 3. Quá tải hoạt chất BHA (nhiều sản phẩm cùng chứa BHA/Salicylic Acid)
  if (hasBHA.length >= 2) {
    conflicts.push({
      id: "duplicate-bha",
      severity: "danger",
      title: "Trùng lặp hoạt chất Salicylic Acid (BHA)",
      description:
        "Dùng nhiều sản phẩm chứa BHA cùng lúc làm tăng nguy cơ bong tróc, khô căng và kích phát phản ứng viêm nặng hơn trên nền da mụn.",
      recommendation:
        "Chỉ giữ lại 1 sản phẩm chứa BHA chính trong chu trình, hoặc dùng cách ngày và bổ sung kem phục hồi chứa B5/Ceramide.",
      involvedProducts: hasBHA.map((x) => x.product.name),
    });
  }

  // 4. Niacinamide nồng độ cao 10% + Acid (BHA / Vitamin C)
  if (hasHighNiacinamide.length > 0 && (hasBHA.length > 0 || hasVitaminC.length > 0)) {
    conflicts.push({
      id: "high-niacinamide-acid",
      severity: "info",
      title: "Lưu ý khi phối hợp Niacinamide 10% với BHA hoặc Vitamin C",
      description:
        "Niacinamide 10% khá đậm đặc; khi thoa liền ngay sau acid trên nền da nhạy cảm có thể gây đỏ mặt thoáng qua hoặc vón cục.",
      recommendation:
        "Chờ 10–15 phút giữa hai bước hoặc tách sáng/tối để da dung nạp êm dịu hơn.",
      involvedProducts: [
        ...hasHighNiacinamide.map((x) => x.product.name),
        ...hasBHA.map((x) => x.product.name),
        ...hasVitaminC.map((x) => x.product.name),
      ],
    });
  }

  // 5. Quá nhiều tinh chất đặc trị da mặt cùng lúc (>= 3 sản phẩm treatment)
  if (hasFaceActives.length >= 3) {
    conflicts.push({
      id: "too-many-actives",
      severity: "danger",
      title: "Nguy cơ quá tải (Overload) – Quá nhiều sản phẩm đặc trị cùng lúc",
      description: `Bạn đang chọn ${hasFaceActives.length} sản phẩm đặc trị da mặt. Bôi chồng nhiều loại cùng lúc không làm da đẹp nhanh hơn mà dễ phá vỡ hàng rào bảo vệ, gây kích ứng diện rộng.`,
      recommendation:
        "Ưu tiên lộ trình tối giản: tối đa 1–2 hoạt chất đặc trị chính, tập trung xử lý vấn đề cấp bách nhất trước (ví dụ: ổn định mụn viêm trước khi trị thâm).",
      involvedProducts: hasFaceActives.map((p) => p.name),
    });
  }

  // 6. Trùng lặp kem dưỡng gót chân
  if (hasFootCream.length >= 2) {
    conflicts.push({
      id: "duplicate-foot-cream",
      severity: "info",
      title: "Trùng lặp công dụng kem dưỡng gót chân",
      description:
        "Bạn chỉ cần chọn 1 loại kem dưỡng gót chân phù hợp nhất với mức độ nứt nẻ và ngân sách của mình.",
      recommendation:
        "Gót chân nứt nhẹ chọn kem thảo dược dịu nhẹ; gót dày sừng lâu năm ưu tiên kem chứa Urea 10%.",
      involvedProducts: hasFootCream.map((p) => p.name),
    });
  }

  // Xây dựng gợi ý phân bổ lịch dùng Sáng / Tối / Theo tuần
  const morning: string[] = [];
  const evening: string[] = [];
  const weeklyOrAsNeeded: string[] = [];

  for (const p of products) {
    const corpus = getIngredientCorpus(p);
    if (p.category === "dau-goi-nam") {
      weeklyOrAsNeeded.push(`${p.name} (Gội 2–3 lần/tuần, ủ 3–5 phút)`);
    } else if (p.category === "kem-duong-got-chan") {
      evening.push(`${p.name} (Thoa buổi tối sau khi ngâm chân ấm, mang tất cotton)`);
    } else if (p.category === "sua-rua-mat") {
      morning.push(`${p.name} (Làm sạch nhẹ nhàng)`);
      evening.push(`${p.name} (Làm sạch sâu cuối ngày)`);
    } else if (corpus.includes("ascorbic acid") || corpus.includes("thiamidol")) {
      morning.push(`${p.name} (Thoa sáng trước kem chống nắng SPF 50+)`);
    } else if (corpus.includes("salicylic acid") || corpus.includes("bha")) {
      weeklyOrAsNeeded.push(`${p.name} (Dùng buổi tối 2–3 lần/tuần, tránh trùng buổi Vitamin C)`);
    } else if (p.category === "kem-ho-tro-nam-viem-da") {
      morning.push(`${p.name} (Thoa mỏng bảo vệ da ban ngày)`);
      evening.push(`${p.name} (Thoa khóa ẩm phục hồi ban đêm)`);
    } else {
      evening.push(`${p.name} (Phục hồi & cân bằng da buổi tối)`);
    }
  }

  const hasDanger = conflicts.some((c) => c.severity === "danger");
  const hasWarning = conflicts.some((c) => c.severity === "warning");

  const status: RoutineSafetyReport["status"] = hasDanger
    ? "conflict"
    : hasWarning || conflicts.length > 0
    ? "caution"
    : "safe";

  const headline =
    status === "conflict"
      ? "Phát hiện trùng lặp hoặc nguy cơ quá tải da!"
      : status === "caution"
      ? "Có thể kết hợp nhưng cần tách buổi hợp lý"
      : "Tổ hợp sản phẩm an toàn & cân bằng";

  const summary =
    status === "conflict"
      ? "Cá Mập phát hiện các sản phẩm bạn chọn có nguy cơ kích ứng hoặc chồng chéo công dụng nếu dùng cùng lúc. Hãy xem cảnh báo chi tiết bên dưới để rút gọn lại lộ trình."
      : status === "caution"
      ? "Các hoạt chất này có thể hỗ trợ nhau tốt nếu bạn tách buổi sáng/tối theo hướng dẫn an toàn bên dưới."
      : `Lộ trình ${products.length} sản phẩm này không có xung đột hoạt chất nguy hiểm và phù hợp để chăm sóc hằng ngày.`;

  return {
    status,
    headline,
    summary,
    conflicts,
    suggestedSchedule: {
      morning,
      evening,
      weeklyOrAsNeeded,
    },
  };
}

/**
 * Tự động chọn ra 2–3 sản phẩm cốt lõi KHÔNG trùng lặp danh mục để làm "Lộ trình gợi ý an toàn mặc định"
 * tránh việc đẩy một loạt 6–8 sản phẩm khiến bệnh nhân hoang mang.
 */
export function pickDefaultSafeRoutine<T extends Product>(rankedProducts: T[]): T[] {
  const chosen: T[] = [];
  const usedCategories = new Set<string>();

  for (const product of rankedProducts) {
    if (chosen.length >= 3) break;
    // Không chọn 2 sản phẩm cùng 1 nhóm chức năng (ví dụ không chọn 2 dầu gội nấm hoặc 2 kem gót chân)
    if (usedCategories.has(product.category)) continue;
    chosen.push(product);
    usedCategories.add(product.category);
  }

  return chosen;
}
