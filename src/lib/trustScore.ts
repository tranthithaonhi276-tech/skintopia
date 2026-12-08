import { ProductReview, TrustScoreResult } from "@/types/derma";

/**
 * Tính điểm Trust Score (0–100%) dựa trên:
 * 1. Điểm sao trung bình hiệu chỉnh Bayesian (trọng số 55%)
 * 2. Tỷ lệ đánh giá từ người mua đã xác minh (trọng số 25%)
 * 3. Độ dày dữ liệu số lượng đánh giá (trọng số 20%)
 */
export function calculateTrustScore(reviews: ProductReview[]): TrustScoreResult {
  const reviewCount = reviews.length;

  if (reviewCount === 0) {
    return {
      score: 0,
      level: "Cần cân nhắc",
      averageRating: 0,
      reviewCount: 0,
      verifiedCount: 0,
      verifiedRatio: 0,
      ratingDistribution: [5, 4, 3, 2, 1].map((stars) => ({
        stars,
        count: 0,
        percentage: 0,
      })),
    };
  }

  const totalStars = reviews.reduce((sum, r) => sum + r.rating, 0);
  const averageRating = Number((totalStars / reviewCount).toFixed(1));

  // Bayesian smoothed rating (prior = 3.8, weight = 1.5)
  const bayesianRating = (totalStars + 3.8 * 1.5) / (reviewCount + 1.5);
  const ratingComponent = (bayesianRating / 5) * 55;

  // Tỷ lệ người mua đã xác minh (verifiedPurchase)
  const verifiedCount = reviews.filter((r) => r.verifiedPurchase).length;
  const verifiedRatio = Math.round((verifiedCount / reviewCount) * 100);
  const verifiedComponent = (verifiedCount / reviewCount) * 25;

  // Độ tin cậy theo số lượng feedback (đạt tối đa khi >= 5 đánh giá trong tập mẫu)
  const volumeFactor = Math.min(1, Math.log2(reviewCount + 1) / Math.log2(6));
  const volumeComponent = volumeFactor * 20;

  const score = Math.min(
    100,
    Math.max(0, Math.round(ratingComponent + verifiedComponent + volumeComponent))
  );

  let level: TrustScoreResult["level"] = "Cần cân nhắc";
  if (score >= 85) {
    level = "Rất đáng tin cậy";
  } else if (score >= 70) {
    level = "Đáng tin cậy";
  }

  const ratingDistribution = [5, 4, 3, 2, 1].map((stars) => {
    const count = reviews.filter((r) => r.rating === stars).length;
    return {
      stars,
      count,
      percentage: Math.round((count / reviewCount) * 100),
    };
  });

  return {
    score,
    level,
    averageRating,
    reviewCount,
    verifiedCount,
    verifiedRatio,
    ratingDistribution,
  };
}
