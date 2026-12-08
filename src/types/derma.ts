export type ConditionId =
  | "mun-viem"
  | "da-dau"
  | "da-kho"
  | "tham-nam"
  | "da-nhay-cam"
  | "nam-da-dau"
  | "nam-tay"
  | "nut-ne-got-chan"
  | "viem-da-co-dia";

export type ConditionGroup = "facial" | "dermatology";

export interface IngredientAdvice {
  name: string;
  reason: string;
}

export interface SkinCondition {
  id: ConditionId;
  name: string;
  shortLabel: string;
  group: ConditionGroup;
  isMedicalCondition: boolean;
  severityHint: string;
  keywords: string[];
  summary: string;
  causes: string[];
  symptoms: string[];
  recommendedIngredients: IngredientAdvice[];
  ingredientsToAvoid: IngredientAdvice[];
  careTips: string[];
  whenToSeeDoctor: string[];
}

export type ProductCategory =
  | "sua-rua-mat"
  | "serum-dac-tri"
  | "kem-duong-phuc-hoi"
  | "dau-goi-nam"
  | "kem-ho-tro-nam-viem-da"
  | "kem-duong-got-chan"
  | "kem-chong-nang"
  | "nuoc-tay-trang"
  | "duong-moi";

export interface KeyIngredient {
  name: string;
  benefit: string;
}

export interface ProductReview {
  id: string;
  author: string;
  skinCondition: string;
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string;
  date: string;
  verifiedPurchase: boolean;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  origin: string;
  price: number;
  volume: string;
  category: ProductCategory;
  categoryLabel: string;
  suitableConditions: ConditionId[];
  keyIngredients: KeyIngredient[];
  fullIngredients: string;
  warnings: string[];
  prosSummary: string[];
  consSummary: string[];
  reviews: ProductReview[];
}

export interface TrustScoreResult {
  score: number; // 0-100
  level: "Rất đáng tin cậy" | "Đáng tin cậy" | "Cần cân nhắc";
  averageRating: number;
  reviewCount: number;
  verifiedCount: number;
  verifiedRatio: number; // 0-100
  ratingDistribution: { stars: number; count: number; percentage: number }[];
}

export interface ProductBadge {
  type: "best-match" | "high-trust" | "in-budget";
  label: string;
}

export type SeverityLevel = "nhẹ" | "trung bình" | "nặng";

export type AnalysisMode = "gemini" | "mock";

export interface DetectedIssue {
  name: string;
  confidence: number;
}

export interface RankedProduct extends Product {
  trustScore: TrustScoreResult;
  matchScore: number; // 0-100
  matchedConditions: ConditionId[];
  matchedIngredients: string[];
  fitReason: string;
  inBudget: boolean;
  badges: ProductBadge[];
}

export type BudgetPreset = "all" | "budget" | "mid" | "premium" | "custom";

export interface BudgetRange {
  min: number;
  max: number;
  preset: BudgetPreset;
}

export interface ImageMetadata {
  hasImage: boolean;
  fileName?: string;
  fileSize?: number;
  mimeType?: string;
  base64Data?: string;
}

export interface AnalyzeRequest {
  description: string;
  selectedConditions: ConditionId[];
  budgetRange: BudgetRange;
  focusGroup?: ConditionGroup;
  imageInfo?: ImageMetadata;
}

export interface DetectedConditionSummary {
  id: ConditionId;
  name: string;
  group: ConditionGroup;
  isMedicalCondition: boolean;
  confidence: number;
  source: "selected" | "text" | "both" | "image-inferred";
}

export interface AnalyzeResponse {
  analysisMode: AnalysisMode;
  modelUsed?: string;
  fallbackReason?: string | null;
  detectedIssues: DetectedIssue[];
  severityLevel: SeverityLevel;
  matchedConditionTags: ConditionId[];
  medicalDisclaimer: string;
  detectedConditions: DetectedConditionSummary[];
  primaryConditionName: string;
  summary: string;
  explanation: string[];
  recommendedIngredients: IngredientAdvice[];
  ingredientsToAvoid: IngredientAdvice[];
  careTips: string[];
  isMedicalCondition: boolean;
  medicalWarning: {
    title: string;
    message: string;
    redFlags: string[];
  } | null;
  imageAssessmentNote: string | null;
  products: RankedProduct[];
  analyzedAt: string;
}
