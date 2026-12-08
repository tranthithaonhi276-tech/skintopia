import { NextResponse } from "next/server";
import { GoogleGenAI, Type } from "@google/genai";
import { CONDITION_MAP } from "@/data/conditions";
import {
  analyzeSkinRequest,
  rankProductsForAnalysis,
  VALID_CONDITION_IDS,
} from "@/lib/analyzer";
import { formatVND } from "@/lib/format";
import {
  AnalyzeRequest,
  AnalyzeResponse,
  ConditionId,
  DetectedConditionSummary,
  DetectedIssue,
  IngredientAdvice,
  SeverityLevel,
} from "@/types/derma";

interface GeminiStructuredOutput {
  detectedIssues: DetectedIssue[];
  severityLevel: SeverityLevel;
  isMedicalCondition: boolean;
  summary: string;
  explanation: string[];
  recommendedIngredients: IngredientAdvice[];
  ingredientsToAvoid: IngredientAdvice[];
  matchedConditionTags: ConditionId[];
  careTips: string[];
  medicalDisclaimer: string;
}

const SYSTEM_INSTRUCTION = `Bạn là bác sĩ da liễu và chuyên gia dược mỹ phẩm của nền tảng DermaAI, trả lời hoàn toàn bằng tiếng Việt chuẩn y khoa, dễ hiểu, khách quan và an toàn.

Nhiệm vụ của bạn:
1. Phân tích đa phương thức dựa trên hình ảnh vùng da (nếu có), mô tả triệu chứng của người dùng và các thẻ vấn đề họ chọn.
2. Nhận diện các vấn đề da có thể gặp phải, đánh giá mức độ (nhẹ / trung bình / nặng) và giải thích nguyên nhân dễ hiểu.
3. Gợi ý hoạt chất nên ưu tiên (kèm lý do) và thành phần/thói quen cần tránh (kèm lý do).
4. Ánh xạ chính xác sang 1 đến 3 mã tình trạng trong danh sách hợp lệ sau cho trường matchedConditionTags:
   - mun-viem (Mụn viêm / mụn trứng cá)
   - da-dau (Da dầu / lỗ chân lông to)
   - da-kho (Da khô / thiếu ẩm bong tróc)
   - tham-nam (Thâm mụn / nám / không đều màu)
   - da-nhay-cam (Da nhạy cảm / dễ kích ứng)
   - nam-da-dau (Nấm da đầu / gàu mảng dai dẳng)
   - nam-tay (Nấm tay / tổ đỉa / mụn nước lòng bàn tay)
   - nut-ne-got-chan (Nứt nẻ gót chân / dày sừng bàn chân)
   - viem-da-co-dia (Viêm da cơ địa / chàm / eczema)
5. QUY TẮC AN TOÀN Y KHOA BẮT BUỘC:
   - Luôn bật isMedicalCondition = true nếu nghi ngờ nấm da đầu, nấm tay/tổ đỉa, viêm da cơ địa/chàm, nhiễm trùng, mụn bọc nang nặng, vết nứt chảy máu hoặc có dấu hiệu lan rộng/mưng mủ/rỉ dịch.
   - Không bao giờ kê đơn thuốc đặc trị hay khuyến khích tự ý dùng Corticoid.
   - medicalDisclaimer luôn phải nêu rõ đây là tham khảo hỗ trợ và khuyên khám bác sĩ chuyên khoa da liễu khi có dấu hiệu bệnh lý.`;

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    detectedIssues: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          confidence: { type: Type.INTEGER },
        },
        required: ["name", "confidence"],
      },
    },
    severityLevel: {
      type: Type.STRING,
      enum: ["nhẹ", "trung bình", "nặng"],
    },
    isMedicalCondition: { type: Type.BOOLEAN },
    summary: { type: Type.STRING },
    explanation: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    recommendedIngredients: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          reason: { type: Type.STRING },
        },
        required: ["name", "reason"],
      },
    },
    ingredientsToAvoid: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          reason: { type: Type.STRING },
        },
        required: ["name", "reason"],
      },
    },
    matchedConditionTags: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING,
        enum: VALID_CONDITION_IDS,
      },
    },
    careTips: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    medicalDisclaimer: { type: Type.STRING },
  },
  required: [
    "detectedIssues",
    "severityLevel",
    "isMedicalCondition",
    "summary",
    "explanation",
    "recommendedIngredients",
    "ingredientsToAvoid",
    "matchedConditionTags",
    "careTips",
    "medicalDisclaimer",
  ],
};

async function analyzeWithGemini(
  payload: AnalyzeRequest,
  apiKey: string
): Promise<AnalyzeResponse> {
  const modelName = process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash";
  const ai = new GoogleGenAI({ apiKey });

  const selectedLabels = payload.selectedConditions
    .map((id) => CONDITION_MAP[id]?.name || id)
    .join(", ");

  const userPromptLines = [
    "Thông tin người dùng cung cấp để phân tích da liễu & tư vấn dược mỹ phẩm:",
    `- Mô tả của người dùng: ${payload.description || "(Không nhập mô tả văn bản)"}`,
    `- Các thẻ tình trạng người dùng tự chọn: ${selectedLabels || "(Chưa chọn thẻ nào)"}`,
    `- Mức ngân sách mong muốn: ${formatVND(payload.budgetRange.min)} – ${formatVND(payload.budgetRange.max)}`,
    `- Có đính kèm ảnh vùng da: ${payload.imageInfo?.hasImage && payload.imageInfo.base64Data ? "Có (hãy quan sát kỹ hình ảnh đính kèm)" : "Không"}`,
    "",
    "Hãy phân tích kỹ lưỡng và trả về đúng cấu trúc JSON theo schema đã quy định.",
  ];

  const parts: Array<
    | { text: string }
    | { inlineData: { mimeType: string; data: string } }
  > = [{ text: userPromptLines.join("\n") }];

  if (payload.imageInfo?.hasImage && payload.imageInfo.base64Data) {
    parts.push({
      inlineData: {
        mimeType: payload.imageInfo.mimeType || "image/jpeg",
        data: payload.imageInfo.base64Data,
      },
    });
  }

  const response = await ai.models.generateContent({
    model: modelName,
    contents: [{ role: "user", parts }],
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: RESPONSE_SCHEMA,
      temperature: 0.3,
    },
  });

  const rawText = response.text;
  if (!rawText) {
    throw new Error("Gemini không trả về nội dung JSON.");
  }

  const parsed = JSON.parse(rawText) as GeminiStructuredOutput;

  // Chuẩn hóa & kiểm tra tính hợp lệ của matchedConditionTags
  const validTagsFromAI = (parsed.matchedConditionTags || []).filter((tag) =>
    VALID_CONDITION_IDS.includes(tag)
  );
  const matchedConditionTags: ConditionId[] =
    validTagsFromAI.length > 0
      ? Array.from(new Set(validTagsFromAI))
      : payload.selectedConditions.length > 0
      ? payload.selectedConditions
      : ["da-nhay-cam"];

  const primaryTag = matchedConditionTags[0];
  const primaryConditionData = CONDITION_MAP[primaryTag];

  // Đảm bảo quy tắc an toàn: nếu có bệnh lý da liễu trong tags, luôn bật isMedicalCondition
  const hasMedicalTag = matchedConditionTags.some(
    (tag) => CONDITION_MAP[tag]?.isMedicalCondition
  );
  const isMedicalCondition = Boolean(parsed.isMedicalCondition) || hasMedicalTag;

  const detectedIssues: DetectedIssue[] =
    Array.isArray(parsed.detectedIssues) && parsed.detectedIssues.length > 0
      ? parsed.detectedIssues.map((issue) => ({
          name: issue.name,
          confidence: Math.min(99, Math.max(50, Math.round(issue.confidence || 85))),
        }))
      : matchedConditionTags.map((tag) => ({
          name: CONDITION_MAP[tag]?.name || tag,
          confidence: 88,
        }));

  const detectedConditions: DetectedConditionSummary[] = matchedConditionTags.map(
    (tag, idx) => {
      const cond = CONDITION_MAP[tag];
      return {
        id: tag,
        name: cond?.name || tag,
        group: cond?.group || "facial",
        isMedicalCondition: cond?.isMedicalCondition || false,
        confidence: detectedIssues[idx]?.confidence ?? 88,
        source: payload.imageInfo?.hasImage ? "both" : "text",
      };
    }
  );

  const recommendedIngredients =
    parsed.recommendedIngredients?.length > 0
      ? parsed.recommendedIngredients
      : primaryConditionData?.recommendedIngredients || [];

  const ingredientsToAvoid =
    parsed.ingredientsToAvoid?.length > 0
      ? parsed.ingredientsToAvoid
      : primaryConditionData?.ingredientsToAvoid || [];

  const redFlags = Array.from(
    new Set(
      matchedConditionTags.flatMap(
        (tag) => CONDITION_MAP[tag]?.whenToSeeDoctor || []
      )
    )
  ).slice(0, 4);

  const medicalDisclaimer =
    parsed.medicalDisclaimer?.trim() ||
    "Kết quả từ DermaAI chỉ mang tính chất tham khảo hỗ trợ chăm sóc da, không thay thế chẩn đoán và phác đồ của bác sĩ da liễu.";

  const medicalWarning = isMedicalCondition
    ? {
        title: "Cảnh báo y tế quan trọng – Khuyến nghị khám Bác sĩ Da liễu",
        message: medicalDisclaimer,
        redFlags,
      }
    : null;

  const rankedProducts = rankProductsForAnalysis({
    matchedConditionTags,
    recommendedIngredients,
    budgetRange: payload.budgetRange,
    primaryConditionId: primaryTag,
  });

  return {
    analysisMode: "gemini",
    modelUsed: modelName,
    fallbackReason: null,
    detectedIssues,
    severityLevel: parsed.severityLevel || (isMedicalCondition ? "trung bình" : "nhẹ"),
    matchedConditionTags,
    medicalDisclaimer,
    detectedConditions,
    primaryConditionName: detectedIssues[0]?.name || primaryConditionData?.name || "Phân tích tình trạng da",
    summary: parsed.summary || primaryConditionData?.summary || "",
    explanation:
      parsed.explanation?.length > 0
        ? parsed.explanation
        : primaryConditionData?.causes || [],
    recommendedIngredients,
    ingredientsToAvoid,
    careTips:
      parsed.careTips?.length > 0
        ? parsed.careTips
        : primaryConditionData?.careTips || [],
    isMedicalCondition,
    medicalWarning,
    imageAssessmentNote: payload.imageInfo?.hasImage
      ? `Gemini Vision (${modelName}) đã trực tiếp phân tích hình ảnh vùng da (${payload.imageInfo.fileName || "ảnh tải lên"}) kết hợp cùng mô tả triệu chứng của bạn.`
      : null,
    products: rankedProducts,
    analyzedAt: new Date().toISOString(),
  };
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<AnalyzeRequest>;

    const description =
      typeof body.description === "string" ? body.description.trim() : "";
    const selectedConditions = Array.isArray(body.selectedConditions)
      ? body.selectedConditions.filter((c): c is ConditionId =>
          VALID_CONDITION_IDS.includes(c as ConditionId)
        )
      : [];
    const hasImage = Boolean(body.imageInfo?.hasImage);

    if (!description && selectedConditions.length === 0 && !hasImage) {
      return NextResponse.json(
        {
          error:
            "Vui lòng tải lên hình ảnh vùng da, chọn ít nhất một vấn đề da hoặc nhập mô tả để DermaAI phân tích.",
        },
        { status: 400 }
      );
    }

    const payload: AnalyzeRequest = {
      description,
      selectedConditions,
      budgetRange: body.budgetRange ?? {
        min: 0,
        max: 2000000,
        preset: "all",
      },
      imageInfo: body.imageInfo,
    };

    const apiKey = process.env.GEMINI_API_KEY?.trim();

    if (!apiKey) {
      const mockResult = analyzeSkinRequest(
        payload,
        "Chưa cấu hình GEMINI_API_KEY trong .env.local — đang chạy chế độ Mock AI dự phòng."
      );
      return NextResponse.json(mockResult, { status: 200 });
    }

    try {
      const geminiResult = await analyzeWithGemini(payload, apiKey);
      return NextResponse.json(geminiResult, { status: 200 });
    } catch (geminiError) {
      console.error("[POST /api/analyze] Gemini API error, falling back to Mock AI:", geminiError);
      const mockResult = analyzeSkinRequest(
        payload,
        "Không thể gọi Gemini API lúc này (kiểm tra lại GEMINI_API_KEY hoặc hạn mức) — hệ thống đã tự động chuyển sang Mock AI dự phòng."
      );
      return NextResponse.json(mockResult, { status: 200 });
    }
  } catch (error) {
    console.error("[POST /api/analyze] Error:", error);
    return NextResponse.json(
      { error: "Không thể xử lý yêu cầu phân tích lúc này. Vui lòng thử lại." },
      { status: 500 }
    );
  }
}
