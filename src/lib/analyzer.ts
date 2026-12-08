import { CONDITION_MAP, SKIN_CONDITIONS } from "@/data/conditions";
import { PRODUCTS } from "@/data/products";
import { formatVND, normalizeVietnamese } from "@/lib/format";
import { calculateTrustScore } from "@/lib/trustScore";
import {
  AnalyzeRequest,
  AnalyzeResponse,
  BudgetRange,
  ConditionId,
  DetectedConditionSummary,
  DetectedIssue,
  IngredientAdvice,
  ProductBadge,
  RankedProduct,
  SeverityLevel,
} from "@/types/derma";

export const VALID_CONDITION_IDS: ConditionId[] = SKIN_CONDITIONS.map((c) => c.id);

export interface CandidateCondition {
  id: ConditionId;
  matchReason: string;
  likelihood: number;
  isPrimaryMatch: boolean;
}

/**
 * Sàng lọc nhanh các khả năng tình trạng da từ mô tả văn bản & nhánh người dùng chọn
 * để hiển thị kèm hình ảnh minh họa cho bệnh nhân đối chiếu và xác nhận lại.
 */
export function screenPotentialConditions(
  description: string,
  focusGroup: "facial" | "dermatology",
  imageFileName?: string
): CandidateCondition[] {
  const rawLower = (description || "").toLowerCase();
  const normalizedText = normalizeVietnamese(description || "");
  const normalizedWithoutScalp = normalizeVietnamese(
    rawLower.replace(/da\s+đầu/g, "vung_toc")
  );
  const normalizedFile = normalizeVietnamese(imageFileName || "");

  const scored = SKIN_CONDITIONS.map((cond) => {
    const textToSearch =
      cond.id === "da-dau" ? normalizedWithoutScalp : normalizedText;
    const matchedKeywords = cond.keywords.filter((kw) =>
      textToSearch.includes(normalizeVietnamese(kw))
    );
    const matchedFile = cond.keywords.filter((kw) =>
      normalizedFile.includes(normalizeVietnamese(kw))
    );

    const sameGroup = cond.group === focusGroup;
    let score = sameGroup ? 25 : 0;
    score += matchedKeywords.length * 28;
    score += matchedFile.length * 16;

    return {
      cond,
      sameGroup,
      matchedKeywords,
      score,
    };
  }).sort((a, b) => b.score - a.score);

  const keywordMatched = scored.filter((item) => item.matchedKeywords.length > 0);
  const pool =
    keywordMatched.length > 0
      ? [
          ...keywordMatched.slice(0, 3),
          ...scored
            .filter(
              (s) =>
                s.sameGroup &&
                !keywordMatched.slice(0, 3).some((k) => k.cond.id === s.cond.id)
            )
            .slice(0, Math.max(0, 3 - keywordMatched.length)),
        ]
      : scored.filter((s) => s.sameGroup).slice(0, 4);

  return pool.map((item, idx) => ({
    id: item.cond.id,
    likelihood: Math.min(95, Math.max(58, 62 + item.matchedKeywords.length * 12 + (item.sameGroup ? 8 : 0))),
    isPrimaryMatch: idx === 0 && item.matchedKeywords.length > 0,
    matchReason:
      item.matchedKeywords.length > 0
        ? `Khớp dấu hiệu từ mô tả của bạn (${item.matchedKeywords.slice(0, 2).join(", ")})`
        : `Tình trạng thường gặp trong nhóm ${
            focusGroup === "dermatology" ? "Bệnh da liễu" : "Chăm sóc da mặt"
          }`,
  }));
}

const SEVERE_MEDICAL_KEYWORDS = [
  "mung mu",
  "chay dich",
  "ri nuoc",
  "chay mau",
  "lan rong",
  "dau nhuc",
  "sung tay",
  "sung do",
  "bong rat nang",
  "rung toc mang",
  "tieu duong",
  "sot",
];

// Các từ khóa hoạt chất chuẩn hóa giúp đối chiếu chính xác giữa gợi ý của Gemini và bảng thành phần sản phẩm
const INGREDIENT_ALIASES: { label: string; patterns: string[] }[] = [
  { label: "Ketoconazole", patterns: ["ketoconazole"] },
  { label: "Selenium Sulfide", patterns: ["selenium sulfide", "selenium ds"] },
  { label: "Salicylic Acid (BHA)", patterns: ["salicylic acid", "bha"] },
  { label: "Niacinamide", patterns: ["niacinamide", "vitamin b3"] },
  { label: "Zinc PCA", patterns: ["zinc pca", "zinc gluconate"] },
  { label: "Panthenol (Vitamin B5)", patterns: ["panthenol", "vitamin b5", "b5"] },
  { label: "Ceramide", patterns: ["ceramide"] },
  { label: "Hyaluronic Acid", patterns: ["hyaluronic acid", "sodium hyaluronate"] },
  { label: "Urea", patterns: ["urea"] },
  { label: "Madecassoside / Rau má", patterns: ["madecassoside", "centella", "rau ma"] },
  { label: "Vitamin C", patterns: ["ascorbic acid", "vitamin c"] },
  { label: "Thiamidol", patterns: ["thiamidol", "isobutylamido thiazolyl resorcinol"] },
  { label: "Glycerin / Glycerol", patterns: ["glycerin", "glycerol"] },
  { label: "Licochalcone A", patterns: ["licochalcone", "glycyrrhiza"] },
  { label: "Yến mạch (Oatmeal)", patterns: ["avena sativa", "yen mach", "oatmeal"] },
  { label: "Lactic Acid", patterns: ["lactic acid"] },
  { label: "Piroctone Olamine", patterns: ["piroctone olamine"] },
];

function dedupeIngredients(items: IngredientAdvice[]): IngredientAdvice[] {
  const seen = new Set<string>();
  const result: IngredientAdvice[] = [];
  for (const item of items) {
    const key = item.name.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      result.push(item);
    }
  }
  return result;
}

function findMatchingIngredients(
  recommendedIngredients: IngredientAdvice[],
  productKeyIngredients: { name: string; benefit: string }[],
  fullIngredients: string
): string[] {
  const recCorpus = normalizeVietnamese(
    recommendedIngredients.map((i) => i.name).join(" ")
  );
  const prodCorpus = normalizeVietnamese(
    `${productKeyIngredients.map((i) => i.name).join(" ")} ${fullIngredients}`
  );

  const matched: string[] = [];
  for (const alias of INGREDIENT_ALIASES) {
    const inRecommended = alias.patterns.some((p) => recCorpus.includes(p));
    const inProduct = alias.patterns.some((p) => prodCorpus.includes(p));
    if (inRecommended && inProduct) {
      matched.push(alias.label);
    }
  }
  return matched;
}

export interface RankProductsInput {
  matchedConditionTags: ConditionId[];
  recommendedIngredients: IngredientAdvice[];
  budgetRange: BudgetRange;
  primaryConditionId?: ConditionId;
}

/**
 * Đối chiếu kết quả phân tích (từ Gemini AI hoặc Mock AI) với danh sách sản phẩm trong src/data/products.ts,
 * tính điểm phù hợp và tạo lời giải thích vì sao sản phẩm hợp với tình trạng da vừa quét.
 */
export function rankProductsForAnalysis({
  matchedConditionTags,
  recommendedIngredients,
  budgetRange,
  primaryConditionId,
}: RankProductsInput): RankedProduct[] {
  const validTags = matchedConditionTags.filter((id) => Boolean(CONDITION_MAP[id]));
  const effectiveTags: ConditionId[] =
    validTags.length > 0 ? validTags : ["da-nhay-cam"];
  const primaryId = primaryConditionId ?? effectiveTags[0];

  const minBudget = budgetRange?.min ?? 0;
  const maxBudget = budgetRange?.max ?? 2000000;

  return PRODUCTS.map((product) => {
    const matchedConditions = product.suitableConditions.filter((cid) =>
      effectiveTags.includes(cid)
    );
    const matchedIngredients = findMatchingIngredients(
      recommendedIngredients,
      product.keyIngredients,
      product.fullIngredients
    );

    const trustScore = calculateTrustScore(product.reviews);
    const inBudget = product.price >= minBudget && product.price <= maxBudget;

    let matchScore = 0;
    if (matchedConditions.length > 0 || matchedIngredients.length >= 2) {
      const primaryMatched = matchedConditions.includes(primaryId);
      const coverageRatio =
        matchedConditions.length / Math.max(1, effectiveTags.length);
      const ingredientBonus = Math.min(12, matchedIngredients.length * 4);

      matchScore = Math.round(
        46 +
          (primaryMatched ? 22 : matchedConditions.length > 0 ? 10 : 0) +
          coverageRatio * 12 +
          ingredientBonus +
          (trustScore.score / 100) * 6 +
          (inBudget ? 4 : 0)
      );
      matchScore = Math.min(99, matchScore);
    }

    const badges: ProductBadge[] = [];
    if (matchScore >= 88) {
      badges.push({ type: "best-match", label: "Phù hợp nhất" });
    }
    if (trustScore.score >= 85) {
      badges.push({ type: "high-trust", label: "Độ tin cậy cao" });
    }
    if (inBudget) {
      badges.push({ type: "in-budget", label: "Phù hợp ngân sách" });
    }

    // Tạo lời giải thích ngắn gọn vì sao sản phẩm phù hợp với tình trạng vừa quét
    const reasonParts: string[] = [];
    if (matchedConditions.length > 0) {
      const condNames = matchedConditions
        .map((cid) => CONDITION_MAP[cid]?.shortLabel)
        .filter(Boolean)
        .join(", ");
      reasonParts.push(`hỗ trợ trực tiếp cho tình trạng ${condNames}`);
    }
    if (matchedIngredients.length > 0) {
      reasonParts.push(
        `chứa hoạt chất được khuyên dùng (${matchedIngredients.slice(0, 3).join(", ")})`
      );
    } else if (product.keyIngredients.length > 0) {
      reasonParts.push(
        `nổi bật với ${product.keyIngredients[0].name}`
      );
    }
    if (inBudget) {
      reasonParts.push(`nằm trong mức ngân sách ${formatVND(minBudget)} – ${formatVND(maxBudget)}`);
    }

    const fitReason =
      reasonParts.length > 0
        ? `Phù hợp vì ${reasonParts.join("; ")}.`
        : `Sản phẩm dược mỹ phẩm có chỉ số tin cậy ${trustScore.score}%.`;

    return {
      ...product,
      trustScore,
      matchScore,
      matchedConditions,
      matchedIngredients,
      fitReason,
      inBudget,
      badges,
    };
  })
    .filter((p) => p.matchScore > 0)
    .sort((a, b) => {
      if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore;
      return b.trustScore.score - a.trustScore.score;
    });
}

export function analyzeSkinRequest(
  payload: AnalyzeRequest,
  fallbackReason: string | null = null
): AnalyzeResponse {
  const rawLower = (payload.description || "").toLowerCase();
  const normalizedText = normalizeVietnamese(payload.description || "");
  // Tránh nhầm lẫn "da đầu" (scalp) với "da dầu" (oily skin) khi bỏ dấu tiếng Việt
  const normalizedWithoutScalp = normalizeVietnamese(
    rawLower.replace(/da\s+đầu/g, "vung_toc")
  );
  const selectedSet = new Set<ConditionId>(payload.selectedConditions || []);
  const imageFileNormalized = normalizeVietnamese(payload.imageInfo?.fileName || "");

  const detectedMap = new Map<ConditionId, DetectedConditionSummary>();

  for (const condition of SKIN_CONDITIONS) {
    const isSelected = selectedSet.has(condition.id);
    const textToSearch =
      condition.id === "da-dau" ? normalizedWithoutScalp : normalizedText;
    const matchedTextKeywords = condition.keywords.filter((kw) =>
      textToSearch.includes(normalizeVietnamese(kw))
    );
    const matchedFileKeywords = condition.keywords.filter((kw) =>
      imageFileNormalized.includes(normalizeVietnamese(kw))
    );

    if (isSelected || matchedTextKeywords.length > 0 || matchedFileKeywords.length > 0) {
      let source: DetectedConditionSummary["source"] = "selected";
      let confidence = 86;

      if (isSelected && matchedTextKeywords.length > 0) {
        source = "both";
        confidence = Math.min(97, 90 + matchedTextKeywords.length * 2);
      } else if (isSelected) {
        source = "selected";
        confidence = payload.imageInfo?.hasImage ? 91 : 86;
      } else if (matchedTextKeywords.length > 0) {
        source = "text";
        confidence = Math.min(92, 78 + matchedTextKeywords.length * 4);
      } else {
        source = "image-inferred";
        confidence = 76;
      }

      detectedMap.set(condition.id, {
        id: condition.id,
        name: condition.name,
        group: condition.group,
        isMedicalCondition: condition.isMedicalCondition,
        confidence,
        source,
      });
    }
  }

  if (detectedMap.size === 0) {
    const fallbackId: ConditionId = "da-nhay-cam";
    const fallbackCond = CONDITION_MAP[fallbackId];
    detectedMap.set(fallbackId, {
      id: fallbackId,
      name: fallbackCond.name,
      group: fallbackCond.group,
      isMedicalCondition: false,
      confidence: 72,
      source: payload.imageInfo?.hasImage ? "image-inferred" : "text",
    });
  }

  const detectedConditions = Array.from(detectedMap.values()).sort((a, b) => {
    if (a.isMedicalCondition !== b.isMedicalCondition) {
      return a.isMedicalCondition ? -1 : 1;
    }
    return b.confidence - a.confidence;
  });

  const matchedConditionTags = detectedConditions.map((d) => d.id);
  const matchedConditionsData = matchedConditionTags
    .map((id) => CONDITION_MAP[id])
    .filter(Boolean);

  const primaryCondition = matchedConditionsData[0];

  const hasSevereSymptom = SEVERE_MEDICAL_KEYWORDS.some((kw) =>
    normalizedText.includes(kw)
  );
  const isMedicalCondition =
    matchedConditionsData.some((c) => c.isMedicalCondition) || hasSevereSymptom;

  const severityLevel: SeverityLevel = hasSevereSymptom
    ? "nặng"
    : isMedicalCondition || matchedConditionsData.length >= 2
    ? "trung bình"
    : "nhẹ";

  const detectedIssues: DetectedIssue[] = detectedConditions.map((c) => ({
    name: c.name,
    confidence: c.confidence,
  }));

  const summaryParts = matchedConditionsData.map((c) => c.summary);
  const summary =
    matchedConditionsData.length === 1
      ? summaryParts[0]
      : `Hệ thống ghi nhận các dấu hiệu liên quan đến ${matchedConditionsData
          .map((c) => c.shortLabel)
          .join(", ")}. ${summaryParts[0]}`;

  const explanation = Array.from(
    new Set(matchedConditionsData.flatMap((c) => c.causes))
  ).slice(0, 5);

  const recommendedIngredients = dedupeIngredients(
    matchedConditionsData.flatMap((c) => c.recommendedIngredients)
  ).slice(0, 6);

  const ingredientsToAvoid = dedupeIngredients(
    matchedConditionsData.flatMap((c) => c.ingredientsToAvoid)
  ).slice(0, 5);

  const careTips = Array.from(
    new Set(matchedConditionsData.flatMap((c) => c.careTips))
  ).slice(0, 5);

  const redFlags = Array.from(
    new Set(matchedConditionsData.flatMap((c) => c.whenToSeeDoctor))
  ).slice(0, 4);

  const medicalDisclaimer = isMedicalCondition
    ? "Tình trạng bạn mô tả có dấu hiệu liên quan đến bệnh lý da liễu cần được chẩn đoán chuyên khoa (như soi nấm hoặc đánh giá mức độ viêm). Kết quả từ DermaAI và các sản phẩm dưới đây chỉ mang tính chất tham khảo hỗ trợ chăm sóc, tuyệt đối không thay thế chỉ định của bác sĩ và không nên tự ý bôi thuốc chứa Corticoid không kê đơn."
    : "Thông tin tư vấn dược mỹ phẩm từ DermaAI mang tính chất tham khảo dựa trên mô tả và dữ liệu thành phần, không thay thế chẩn đoán y khoa chuyên sâu.";

  const medicalWarning = isMedicalCondition
    ? {
        title: "Cảnh báo y tế quan trọng – Khuyến nghị khám Bác sĩ Da liễu",
        message: medicalDisclaimer,
        redFlags,
      }
    : null;

  const imageAssessmentNote = payload.imageInfo?.hasImage
    ? `Đã tiếp nhận ảnh vùng da (${payload.imageInfo.fileName || "hình ảnh tải lên"}) ở chế độ Mock AI dự phòng. Thêm GEMINI_API_KEY vào .env.local để kích hoạt phân tích thị giác trực tiếp bằng Gemini 2.5 Flash.`
    : null;

  const rankedProducts = rankProductsForAnalysis({
    matchedConditionTags,
    recommendedIngredients,
    budgetRange: payload.budgetRange,
    primaryConditionId: primaryCondition.id,
  });

  return {
    analysisMode: "mock",
    modelUsed: "mock-derma-engine",
    fallbackReason,
    detectedIssues,
    severityLevel,
    matchedConditionTags,
    medicalDisclaimer,
    detectedConditions,
    primaryConditionName: primaryCondition.name,
    summary,
    explanation,
    recommendedIngredients,
    ingredientsToAvoid,
    careTips,
    isMedicalCondition,
    medicalWarning,
    imageAssessmentNote,
    products: rankedProducts,
    analyzedAt: new Date().toISOString(),
  };
}
