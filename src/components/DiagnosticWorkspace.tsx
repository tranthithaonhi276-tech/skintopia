"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Sparkles,
  SlidersHorizontal,
  ShieldCheck,
  Wallet,
  RotateCcw,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  Check,
  ShoppingBag,
  Search,
  HelpCircle,
  Sun,
} from "lucide-react";
import { CONDITION_MAP } from "@/data/conditions";
import {
  AnalyzeResponse,
  BudgetPreset,
  BudgetRange,
  ConditionGroup,
  ConditionId,
  ProductCategory,
  RankedProduct,
} from "@/types/derma";
import { pickDefaultSafeRoutine } from "@/lib/routineSafety";
import { formatVND } from "@/lib/format";
import { useCart } from "@/context/CartContext";
import { ImageUploader, UploadedImageState } from "@/components/ImageUploader";
import { AnalysisReport } from "@/components/AnalysisReport";
import { ProductCard } from "@/components/ProductCard";
import { ProductDetailModal } from "@/components/ProductDetailModal";
import { MascotAvatar } from "@/components/MascotAvatar";
import { MascotGuide } from "@/components/MascotGuide";
import { RoutineSafetyPanel } from "@/components/RoutineSafetyPanel";
import { CrabWalkingLoader } from "@/components/CrabWalkingLoader";
import { EverydayCosmeticsFinder } from "@/components/EverydayCosmeticsFinder";
import { SkinQuizAndFaq } from "@/components/SkinQuizAndFaq";

type HomeMode = "hub" | "everyday" | "diagnose" | "quiz";
type FunnelStep = 1 | 2 | 3;
type SortMode = "match" | "trust" | "budget";
type BodyZoneId = "da-dau" | "ban-tay" | "got-chan" | "co-the";

interface BodyZoneConfig {
  id: BodyZoneId;
  label: string;
  subtitle: string;
  mappedCondition: ConditionId;
  symptomChips: string[];
}

const BODY_ZONES: BodyZoneConfig[] = [
  {
    id: "da-dau",
    label: "Da đầu",
    subtitle: "Gàu mảng, ngứa, nấm da đầu",
    mappedCondition: "nam-da-dau",
    symptomChips: [
      "Gàu mảng trắng bám chân tóc",
      "Ngứa da đầu khi đổ mồ hôi",
      "Nấm da đầu tái phát",
      "Da đầu bong vảy kèm rụng tóc",
    ],
  },
  {
    id: "ban-tay",
    label: "Bàn tay",
    subtitle: "Mụn nước, bong tróc, tổ đỉa/nấm tay",
    mappedCondition: "nam-tay",
    symptomChips: [
      "Mụn nước sâu ở kẽ/lòng bàn tay",
      "Bong tróc da tay khô rát",
      "Nghi ngờ tổ đỉa / nấm tay",
      "Nứt nẻ tay khi tiếp xúc nước rửa chén",
    ],
  },
  {
    id: "got-chan",
    label: "Gót chân",
    subtitle: "Khô nứt nẻ, dày sừng chai cứng",
    mappedCondition: "nut-ne-got-chan",
    symptomChips: [
      "Khô nứt nẻ viền gót chân",
      "Dày sừng chai cứng lâu năm",
      "Đau rát gót chân khi đi lại",
    ],
  },
  {
    id: "co-the",
    label: "Cơ thể / Lưng / Ngực",
    subtitle: "Viêm da cơ địa, chàm, mẩn đỏ ngứa",
    mappedCondition: "viem-da-co-dia",
    symptomChips: [
      "Mảng da khô đỏ ngứa nhiều về đêm",
      "Viêm da cơ địa / chàm ở nếp gấp",
      "Da vùng thân bong tróc, dễ kích ứng",
    ],
  },
];

interface FacialIssueConfig {
  id: string;
  label: string;
  subtitle: string;
  conditions: ConditionId[];
  symptomText: string;
}

const FACIAL_ISSUES: FacialIssueConfig[] = [
  {
    id: "facial-acne",
    label: "Mụn viêm / Mụn ẩn",
    subtitle: "Đổ dầu vùng chữ T, mụn sưng đỏ, bít tắc lỗ chân lông",
    conditions: ["mun-viem", "da-dau"],
    symptomText: "Da mặt đổ dầu nhiều, nổi mụn viêm đỏ và mụn ẩn",
  },
  {
    id: "facial-dry",
    label: "Da khô / Thiếu ẩm",
    subtitle: "Căng rát sau khi rửa mặt, bong vảy nhỏ, mốc nền",
    conditions: ["da-kho"],
    symptomText: "Da mặt khô căng, thiếu ẩm và bong tróc nhẹ",
  },
  {
    id: "facial-melasma",
    label: "Thâm mụn / Nám",
    subtitle: "Đốm nâu, vết thâm sau mụn, sắc da không đều màu",
    conditions: ["tham-nam"],
    symptomText: "Da có vết thâm sau mụn, đốm nâu và không đều màu",
  },
  {
    id: "facial-sensitive",
    label: "Da nhạy cảm / Mẩn đỏ",
    subtitle: "Dễ ửng đỏ, châm chích khi đổi thời tiết hoặc mỹ phẩm",
    conditions: ["da-nhay-cam"],
    symptomText: "Da mặt nhạy cảm, dễ ửng đỏ và châm chích",
  },
];

const BUDGET_CARDS: {
  id: BudgetPreset;
  label: string;
  desc: string;
  min: number;
  max: number;
}[] = [
  {
    id: "budget",
    label: "Dưới 200.000đ",
    desc: "Bình dân, dễ tiếp cận",
    min: 0,
    max: 200000,
  },
  {
    id: "mid",
    label: "200.000đ – 500.000đ",
    desc: "Tầm trung phổ biến",
    min: 200000,
    max: 500000,
  },
  {
    id: "premium",
    label: "Trên 500.000đ",
    desc: "Cao cấp chuyên sâu",
    min: 500000,
    max: 1500000,
  },
  {
    id: "all",
    label: "Tất cả mức giá",
    desc: "Không giới hạn",
    min: 0,
    max: 2000000,
  },
];

const REGULAR_COSMETIC_CATEGORIES = new Set([
  "sua-rua-mat",
  "serum-dac-tri",
  "kem-duong-phuc-hoi",
]);

export function DiagnosticWorkspace() {
  const searchParams = useSearchParams();
  const sectionTopRef = useRef<HTMLDivElement | null>(null);
  const resultsRef = useRef<HTMLDivElement | null>(null);

  const { totalCount, openCart, addToCart, addComboToCart } = useCart();

  // Top-level clean 3-entry mode
  const [homeMode, setHomeMode] = useState<HomeMode>("hub");
  const [everydayInitialCat, setEverydayInitialCat] = useState<ProductCategory | "all">("all");
  const [everydayInitialSkin, setEverydayInitialSkin] = useState<ConditionId | "all">("all");

  // 3-step Diagnose Funnel state
  const [step, setStep] = useState<FunnelStep>(1);
  const [focusGroup, setFocusGroup] = useState<ConditionGroup | null>(null);
  const [selectedBodyZone, setSelectedBodyZone] = useState<BodyZoneId | null>(null);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [selectedFacialIds, setSelectedFacialIds] = useState<string[]>([]);
  const [uploadedImage, setUploadedImage] = useState<UploadedImageState | null>(null);
  const [description, setDescription] = useState("");

  // Budget (no slider: presets + direct numeric input)
  const [budgetRange, setBudgetRange] = useState<BudgetRange>({
    preset: "mid",
    min: 200000,
    max: 500000,
  });
  const [customBudgetInput, setCustomBudgetInput] = useState("");

  // Analysis & results state
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalyzeResponse | null>(null);
  const [routineProductIds, setRoutineProductIds] = useState<string[]>([]);

  // Sort & filter
  const [sortMode, setSortMode] = useState<SortMode>("match");
  const [strictBudgetOnly, setStrictBudgetOnly] = useState(false);
  const [activeProduct, setActiveProduct] = useState<RankedProduct | null>(null);

  // Sync URL query params (?mode=quiz, ?mode=everyday&cat=..., ?condition=...)
  useEffect(() => {
    const modeParam = searchParams.get("mode");
    const catParam = searchParams.get("cat");
    const condParam = searchParams.get("condition") as ConditionId | null;

    if (modeParam === "quiz") {
      setHomeMode("quiz");
      return;
    }

    if (modeParam === "everyday") {
      setHomeMode("everyday");
      if (catParam === "duong-moi") setEverydayInitialCat("duong-moi");
      else if (catParam === "tay-trang") setEverydayInitialCat("nuoc-tay-trang");
      else if (catParam === "chong-nang") setEverydayInitialCat("kem-chong-nang");
      else setEverydayInitialCat("all");
      return;
    }

    if (condParam && CONDITION_MAP[condParam]) {
      const cond = CONDITION_MAP[condParam];
      setHomeMode("diagnose");
      setFocusGroup(cond.group);
      setStep(2);

      if (cond.group === "dermatology") {
        const zone = BODY_ZONES.find((z) => z.mappedCondition === condParam);
        if (zone) {
          setSelectedBodyZone(zone.id);
          setSelectedSymptoms([zone.symptomChips[0]]);
        }
      } else {
        const facial = FACIAL_ISSUES.find((f) => f.conditions.includes(condParam));
        if (facial) {
          setSelectedFacialIds([facial.id]);
        }
      }
    }
  }, [searchParams]);

  const scrollToTop = () => {
    setTimeout(() => {
      sectionTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  const handleSelectRegion = (group: ConditionGroup) => {
    setFocusGroup(group);
    setSelectedBodyZone(null);
    setSelectedSymptoms([]);
    setSelectedFacialIds([]);
    setErrorMessage(null);
    setAnalysisResult(null);
    setStep(2);
    scrollToTop();
  };

  const handleSelectBodyZone = (zone: BodyZoneConfig) => {
    setSelectedBodyZone(zone.id);
    setSelectedSymptoms([zone.symptomChips[0]]);
    setErrorMessage(null);
  };

  const toggleSymptomChip = (symptom: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom)
        ? prev.filter((item) => item !== symptom)
        : [...prev, symptom]
    );
  };

  const toggleFacialIssue = (issueId: string) => {
    setErrorMessage(null);
    setSelectedFacialIds((prev) => {
      if (prev.includes(issueId)) {
        return prev.filter((id) => id !== issueId);
      }
      if (prev.length >= 2) {
        return [prev[1], issueId];
      }
      return [...prev, issueId];
    });
  };

  const handleCustomBudgetChange = (raw: string) => {
    const digitsOnly = raw.replace(/\D/g, "");
    setCustomBudgetInput(digitsOnly);
    const num = Number(digitsOnly);
    if (num > 0) {
      setBudgetRange({
        preset: "custom",
        min: 0,
        max: num,
      });
    }
  };

  const derivedConditions = useMemo<ConditionId[]>(() => {
    if (focusGroup === "dermatology" && selectedBodyZone) {
      const zone = BODY_ZONES.find((z) => z.id === selectedBodyZone);
      return zone ? [zone.mappedCondition] : [];
    }
    if (focusGroup === "facial" && selectedFacialIds.length > 0) {
      const ids = selectedFacialIds.flatMap(
        (fid) => FACIAL_ISSUES.find((f) => f.id === fid)?.conditions || []
      );
      return Array.from(new Set(ids));
    }
    return [];
  }, [focusGroup, selectedBodyZone, selectedFacialIds]);

  const handleContinueToStep3 = () => {
    setErrorMessage(null);
    const hasSelection =
      derivedConditions.length > 0 ||
      description.trim().length > 0 ||
      Boolean(uploadedImage);

    if (!hasSelection) {
      setErrorMessage(
        focusGroup === "dermatology"
          ? "Vui lòng chọn 1 vị trí trên cơ thể, tải ảnh hoặc nhập mô tả."
          : "Vui lòng chọn ít nhất 1 nhóm vấn đề da mặt, tải ảnh hoặc nhập mô tả."
      );
      return;
    }

    setStep(3);
    scrollToTop();
  };

  const handleRunAnalysis = async () => {
    setErrorMessage(null);
    setIsAnalyzing(true);
    setAnalysisResult(null);

    const startedAt = Date.now();

    try {
      let imagePayload: {
        hasImage: boolean;
        fileName?: string;
        fileSize?: number;
        mimeType?: string;
        base64Data?: string;
      } = { hasImage: false };

      if (uploadedImage) {
        const rawPreview = uploadedImage.previewUrl || "";
        const base64Match = rawPreview.match(/^data:([^;]+);base64,(.+)$/);
        imagePayload = {
          ...uploadedImage.metadata,
          hasImage: true,
          mimeType:
            base64Match?.[1] || uploadedImage.metadata.mimeType || "image/jpeg",
          base64Data: base64Match?.[2] || undefined,
        };
      }

      const combinedDescriptionParts: string[] = [];
      if (selectedSymptoms.length > 0) {
        combinedDescriptionParts.push(selectedSymptoms.join(", "));
      }
      if (focusGroup === "facial" && selectedFacialIds.length > 0 && !description.trim()) {
        const facialTexts = selectedFacialIds
          .map((fid) => FACIAL_ISSUES.find((f) => f.id === fid)?.symptomText)
          .filter(Boolean);
        combinedDescriptionParts.push(facialTexts.join(". "));
      }
      if (description.trim()) {
        combinedDescriptionParts.push(description.trim());
      }

      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          description: combinedDescriptionParts.join(". "),
          selectedConditions: derivedConditions,
          focusGroup: focusGroup ?? undefined,
          budgetRange,
          imageInfo: imagePayload,
        }),
      });

      const data = await response.json();

      // Giữ hiệu ứng Cua bò ngang chậm rãi tối thiểu 1.8s
      const elapsed = Date.now() - startedAt;
      if (elapsed < 1800) {
        await new Promise((r) => setTimeout(r, 1800 - elapsed));
      }

      if (!response.ok) {
        setErrorMessage(data.error || "Đã xảy ra lỗi khi phân tích.");
        return;
      }

      const typedResult = data as AnalyzeResponse;
      setAnalysisResult(typedResult);

      const safeDefaults = pickDefaultSafeRoutine(typedResult.products);
      setRoutineProductIds(safeDefaults.map((p) => p.id));
      setSortMode("match");
      setStrictBudgetOnly(false);

      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
    } catch {
      setErrorMessage("Không thể kết nối tới máy chủ phân tích. Vui lòng thử lại.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleResetDiagnose = () => {
    setStep(1);
    setFocusGroup(null);
    setSelectedBodyZone(null);
    setSelectedSymptoms([]);
    setSelectedFacialIds([]);
    setUploadedImage(null);
    setDescription("");
    setBudgetRange({ preset: "mid", min: 200000, max: 500000 });
    setCustomBudgetInput("");
    setAnalysisResult(null);
    setRoutineProductIds([]);
    setErrorMessage(null);
    scrollToTop();
  };

  const selectedRoutineProducts = useMemo(() => {
    if (!analysisResult) return [];
    return analysisResult.products.filter((p) =>
      routineProductIds.includes(p.id)
    );
  }, [analysisResult, routineProductIds]);

  const toggleProductInRoutine = (product: RankedProduct) => {
    setRoutineProductIds((prev) =>
      prev.includes(product.id)
        ? prev.filter((id) => id !== product.id)
        : [...prev, product.id]
    );
  };

  const handleResetRoutineToSafe = () => {
    if (!analysisResult) return;
    const safeDefaults = pickDefaultSafeRoutine(analysisResult.products);
    setRoutineProductIds(safeDefaults.map((p) => p.id));
  };

  const displayedProducts = useMemo(() => {
    if (!analysisResult) return [];
    let list = [...analysisResult.products];

    if (strictBudgetOnly) {
      list = list.filter((p) => p.inBudget);
    }

    if (sortMode === "trust") {
      list.sort((a, b) => {
        if (b.trustScore.score !== a.trustScore.score) {
          return b.trustScore.score - a.trustScore.score;
        }
        return b.matchScore - a.matchScore;
      });
    } else if (sortMode === "budget") {
      list.sort((a, b) => {
        if (a.inBudget !== b.inBudget) return a.inBudget ? -1 : 1;
        return a.price - b.price;
      });
    } else {
      list.sort((a, b) => {
        if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore;
        return b.trustScore.score - a.trustScore.score;
      });
    }

    return list;
  }, [analysisResult, sortMode, strictBudgetOnly]);

  const isSevereMedical = Boolean(
    analysisResult?.isMedicalCondition && analysisResult?.severityLevel === "nặng"
  );

  const shouldHideCartForProduct = (product: RankedProduct) => {
    if (!analysisResult?.isMedicalCondition) return false;
    if (isSevereMedical) return true;
    return REGULAR_COSMETIC_CATEGORIES.has(product.category);
  };

  const activeBodyZoneConfig = BODY_ZONES.find((z) => z.id === selectedBodyZone);

  return (
    <div
      ref={sectionTopRef}
      className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 space-y-10 scroll-mt-20"
    >
      {/* ==================== CLEAN EDITORIAL HUB (DEFAULT VIEW) ==================== */}
      {homeMode === "hub" && (
        <div className="space-y-10">
          {/* Airy Minimal Hero with 3 Real Clay Mascots */}
          <section className="text-center max-w-3xl mx-auto space-y-6">
            <div className="flex items-center justify-center gap-3 sm:gap-5">
              <MascotAvatar mascotId="cua" size="lg" className="!rounded-3xl" />
              <MascotAvatar mascotId="ca-map" size="lg" className="!rounded-3xl -mt-3" />
              <MascotAvatar mascotId="ca-sau" size="lg" className="!rounded-3xl" />
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1e293b] leading-[1.15]">
                Chọn mỹ phẩm đúng da,
                <br className="hidden sm:inline" />{" "}
                <span className="text-[#f07b62]">vừa túi tiền</span> cho mọi người
              </h1>
              <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
                Từ kem chống nắng, nước tẩy trang, dưỡng môi hằng ngày đến soi tình trạng da — bộ 3 Cua, Cá Mập và Cá Sấu giúp bạn chọn đơn giản mà không rối mắt.
              </p>
            </div>
          </section>

          {/* 3 Ultra-Clean Entry Cards */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Entry 1: Everyday Cosmetics */}
            <button
              type="button"
              onClick={() => {
                setEverydayInitialCat("all");
                setEverydayInitialSkin("all");
                setHomeMode("everyday");
                scrollToTop();
              }}
              className="group text-left rounded-3xl border border-[#dceee6] bg-white p-7 hover:border-[#1e293b] hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f2fbf7] text-[#f07b62] mb-5 group-hover:bg-[#1e293b] group-hover:text-white transition-colors">
                  <Sun className="h-6 w-6" />
                </div>
                <h2 className="text-lg font-bold text-[#1e293b]">
                  Tìm mỹ phẩm hằng ngày
                </h2>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                  Kem chống nắng, nước tẩy trang, son dưỡng có màu, sữa rửa mặt theo loại da &amp; ngân sách.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#1e293b] group-hover:translate-x-1 transition-transform">
                Khám phá ngay
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>

            {/* Entry 2: 3-Step Skin Check */}
            <button
              type="button"
              onClick={() => {
                setHomeMode("diagnose");
                setStep(1);
                scrollToTop();
              }}
              className="group text-left rounded-3xl border border-[#dceee6] bg-white p-7 hover:border-[#1e293b] hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f2fbf7] text-[#244855] mb-5 group-hover:bg-[#1e293b] group-hover:text-white transition-colors">
                  <Search className="h-6 w-6" />
                </div>
                <h2 className="text-lg font-bold text-[#1e293b]">
                  Soi tình trạng da 3 bước
                </h2>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                  Tải ảnh hoặc mô tả dấu hiệu da mặt, da đầu, tay chân để Cua soi thành phần &amp; cảnh báo an toàn.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#1e293b] group-hover:translate-x-1 transition-transform">
                Bắt đầu soi da
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>

            {/* Entry 3: Skin Type Quiz & Everyday Q&A */}
            <button
              type="button"
              onClick={() => {
                setHomeMode("quiz");
                scrollToTop();
              }}
              className="group text-left rounded-3xl border border-[#dceee6] bg-white p-7 hover:border-[#1e293b] hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f2fbf7] text-[#7bc47f] mb-5 group-hover:bg-[#1e293b] group-hover:text-white transition-colors">
                  <HelpCircle className="h-6 w-6" />
                </div>
                <h2 className="text-lg font-bold text-[#1e293b]">
                  Tôi là loại da gì? &amp; Hỏi đáp
                </h2>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                  Test nhanh 3 câu xác định loại da và giải đáp các câu hỏi thường gặp về chọn mỹ phẩm.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#1e293b] group-hover:translate-x-1 transition-transform">
                Test &amp; Xem giải đáp
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>
          </section>

          <div className="text-center">
            <Link
              href="/gioi-thieu"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#1e293b] underline underline-offset-4"
            >
              Mới ghé lần đầu? Xem giới thiệu bộ 3 Cua · Cá Mập · Cá Sấu &amp; Feedback
            </Link>
          </div>
        </div>
      )}

      {/* ==================== TOP MODE SWITCHER WHEN INSIDE A FLOW ==================== */}
      {homeMode !== "hub" && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setHomeMode("hub");
              scrollToTop();
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#dceee6] px-4 py-2 text-xs font-bold text-[#1e293b] hover:border-[#1e293b] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Về trang chính
          </button>

          <div className="flex flex-wrap items-center gap-1.5 rounded-full bg-white border border-[#dceee6] p-1">
            {(
              [
                { id: "everyday", label: "Mỹ phẩm hằng ngày" },
                { id: "diagnose", label: "Soi tình trạng da" },
                { id: "quiz", label: "Test loại da & Hỏi đáp" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setHomeMode(tab.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  homeMode === tab.id
                    ? "bg-[#1e293b] text-white"
                    : "text-slate-600 hover:text-[#1e293b]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ==================== MODE 1: EVERYDAY COSMETICS FINDER ==================== */}
      {homeMode === "everyday" && (
        <EverydayCosmeticsFinder
          key={`${everydayInitialCat}-${everydayInitialSkin}`}
          initialCategory={everydayInitialCat}
          initialSkinType={everydayInitialSkin}
          onSelectProduct={setActiveProduct}
        />
      )}

      {/* ==================== MODE 3: SKIN QUIZ & FAQ ==================== */}
      {homeMode === "quiz" && (
        <SkinQuizAndFaq
          onJumpToEveryday={(skinType) => {
            setEverydayInitialCat("all");
            setEverydayInitialSkin(skinType);
            setHomeMode("everyday");
            scrollToTop();
          }}
        />
      )}

      {/* ==================== MODE 2: 3-STEP SKIN CHECK FUNNEL ==================== */}
      {homeMode === "diagnose" && (
        <div className="space-y-6">
          {/* Minimal 3-Step Indicator */}
          <nav
            aria-label="Phễu tư vấn 3 bước"
            className="mx-auto max-w-xl rounded-full border border-[#dceee6] bg-white px-5 py-2.5 shadow-2xs"
          >
            <ol className="grid grid-cols-3 gap-2">
              {(
                [
                  { num: 1, title: "Chọn vùng da" },
                  { num: 2, title: "Gửi Cua soi" },
                  { num: 3, title: "Ngân sách" },
                ] as const
              ).map((item) => {
                const done = step > item.num || (item.num === 3 && Boolean(analysisResult));
                const current = step === item.num && !analysisResult;
                return (
                  <li key={item.num} className="flex items-center justify-center gap-2 min-w-0">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition-colors ${
                        done
                          ? "bg-[#7bc47f] text-white"
                          : current
                          ? "bg-[#1e293b] text-white"
                          : "bg-slate-100 text-slate-400"
                      }`}
                    >
                      {done ? <Check className="h-3.5 w-3.5" /> : item.num}
                    </span>
                    <span
                      className={`truncate text-xs font-semibold ${
                        current ? "text-[#1e293b]" : done ? "text-slate-600" : "text-slate-400"
                      }`}
                    >
                      {item.title}
                    </span>
                  </li>
                );
              })}
            </ol>
          </nav>

          {/* STEP 1: 2 HUMAN PHOTO CARDS (FACIAL & BODY/SCALP) */}
          {step === 1 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Card 1: Da Mặt with natural human photo */}
              <button
                type="button"
                onClick={() => handleSelectRegion("facial")}
                className="group text-left rounded-3xl border border-[#dceee6] bg-white overflow-hidden hover:border-[#1e293b] hover:shadow-lg transition-all cursor-pointer flex flex-col"
              >
                <div className="relative h-56 w-full overflow-hidden bg-[#ebfbf5]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/facial.jpg"
                    alt="Chăm sóc da mặt tự nhiên cho mọi người"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-[#1e293b]">
                      Da Mặt
                    </h2>
                    <p className="mt-1.5 text-sm text-slate-500 leading-relaxed">
                      Mụn, dầu, khô bong tróc, thâm sạm, kích ứng.
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#1e293b] group-hover:translate-x-1 transition-transform">
                    Chọn Da Mặt
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </button>

              {/* Card 2: Da Body & Da Đầu with natural human photo */}
              <button
                type="button"
                onClick={() => handleSelectRegion("dermatology")}
                className="group text-left rounded-3xl border border-[#dceee6] bg-white overflow-hidden hover:border-[#1e293b] hover:shadow-lg transition-all cursor-pointer flex flex-col"
              >
                <div className="relative h-56 w-full overflow-hidden bg-[#ebfbf5]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/body.jpg"
                    alt="Chăm sóc da body, tay chân và da đầu"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-[#1e293b]">
                      Da Body, Da Đầu &amp; Tay Chân
                    </h2>
                    <p className="mt-1.5 text-sm text-slate-500 leading-relaxed">
                      Nấm da đầu, nấm tay/tổ đỉa, nứt nẻ gót chân, viêm da vùng thân.
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#1e293b] group-hover:translate-x-1 transition-transform">
                    Chọn Da Body &amp; Da Đầu
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </button>
            </div>
          )}

          {/* STEP 2: TARGETING & SEND TO CUA */}
          {step === 2 && focusGroup && (
            <section className="space-y-4">
              <MascotGuide
                mascotId="cua"
                stepLabel="Bước 2 / 3"
                message={
                  focusGroup === "dermatology"
                    ? "Chọn vị trí cụ thể rồi tích dấu hiệu gần giống nhất nhé. Ảnh bạn tải lên sẽ được xóa ngay sau khi Cua quét xong."
                    : "Chọn nhóm vấn đề da mặt bạn đang quan tâm, kèm ảnh hoặc mô tả ngắn để Cua kiểm tra bảng hoạt chất phù hợp."
                }
              />

              <div className="rounded-3xl border border-[#dceee6] bg-white p-6 sm:p-7 shadow-2xs space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <h2 className="text-lg font-bold text-[#1e293b]">
                    {focusGroup === "facial"
                      ? "Khoanh vùng Da Mặt"
                      : "Khoanh vùng Da Body, Da Đầu & Tay Chân"}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#1e293b] cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Quay lại Bước 1
                  </button>
                </div>

                {focusGroup === "dermatology" && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {BODY_ZONES.map((zone) => {
                        const active = selectedBodyZone === zone.id;
                        return (
                          <button
                            key={zone.id}
                            type="button"
                            onClick={() => handleSelectBodyZone(zone)}
                            className={`rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                              active
                                ? "border-[#1e293b] bg-[#1e293b] text-white"
                                : "border-[#dceee6] bg-[#f2fbf7]/60 text-[#1e293b] hover:border-[#1e293b]/40"
                            }`}
                          >
                            <div className="text-sm font-bold">{zone.label}</div>
                            <div
                              className={`mt-1 text-[11px] leading-snug ${
                                active ? "text-slate-200" : "text-slate-500"
                              }`}
                            >
                              {zone.subtitle}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {activeBodyZoneConfig && (
                      <div className="rounded-2xl bg-[#f2fbf7] border border-[#dceee6] p-4">
                        <p className="text-xs font-bold text-[#1e293b] mb-2.5">
                          Gợi ý triệu chứng ở {activeBodyZoneConfig.label}:
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {activeBodyZoneConfig.symptomChips.map((chip) => {
                            const active = selectedSymptoms.includes(chip);
                            return (
                              <button
                                key={chip}
                                type="button"
                                onClick={() => toggleSymptomChip(chip)}
                                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                                  active
                                    ? "border-[#f07b62] bg-[#f07b62] text-white"
                                    : "border-[#dceee6] bg-white text-slate-700 hover:border-[#f07b62]"
                                }`}
                              >
                                {chip}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {focusGroup === "facial" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {FACIAL_ISSUES.map((issue) => {
                      const active = selectedFacialIds.includes(issue.id);
                      return (
                        <button
                          key={issue.id}
                          type="button"
                          onClick={() => toggleFacialIssue(issue.id)}
                          className={`rounded-2xl border p-4 text-left transition-all cursor-pointer flex items-start justify-between gap-2 ${
                            active
                              ? "border-[#1e293b] bg-[#1e293b] text-white"
                              : "border-[#dceee6] bg-[#f2fbf7]/60 text-[#1e293b] hover:border-[#1e293b]/40"
                          }`}
                        >
                          <div>
                            <div className="text-sm font-bold">{issue.label}</div>
                            <div
                              className={`mt-1 text-xs ${
                                active ? "text-slate-200" : "text-slate-500"
                              }`}
                            >
                              {issue.subtitle}
                            </div>
                          </div>
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                              active
                                ? "border-white bg-white text-[#1e293b]"
                                : "border-slate-300 bg-white"
                            }`}
                          >
                            {active && <Check className="h-3 w-3" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-1">
                  <div className="lg:col-span-6">
                    <ImageUploader
                      value={uploadedImage}
                      onChange={setUploadedImage}
                    />
                  </div>
                  <div className="lg:col-span-6 flex flex-col">
                    <label
                      htmlFor="detailed-description"
                      className="text-sm font-semibold text-[#1e293b] mb-2"
                    >
                      Mô tả thêm{" "}
                      <span className="text-xs font-normal text-slate-400">
                        (Tùy chọn)
                      </span>
                    </label>
                    <textarea
                      id="detailed-description"
                      rows={8}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Ví dụ: Da bị khoảng 2 tuần, ngứa nhiều về tối hoặc bạn muốn tìm loại dịu nhẹ không mùi..."
                      className="flex-1 w-full rounded-2xl border border-[#dceee6] bg-[#f2fbf7]/50 px-4 py-3 text-sm text-[#1e293b] placeholder:text-slate-400 focus:border-[#1e293b] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {errorMessage && (
                  <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs sm:text-sm font-medium text-rose-700">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="flex items-center justify-end pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={handleContinueToStep3}
                    className="inline-flex items-center gap-2 rounded-2xl bg-[#1e293b] px-6 py-3 text-sm font-bold text-white hover:bg-[#334155] transition-colors cursor-pointer"
                  >
                    Tiếp tục chọn ngân sách
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* STEP 3: BUDGET PRESETS + DIRECT NUMERIC INPUT (NO SLIDER) */}
          {step === 3 && (
            <section className="space-y-4">
              <MascotGuide
                mascotId="ca-map"
                stepLabel="Bước 3 / 3"
                message="Chọn nhanh mức ngân sách hoặc gõ trực tiếp số tiền bạn muốn chi nhé! Cá Mập sẽ tính luôn đơn giá trên mỗi 10ml/10g để so sánh khách quan."
              />

              <div className="rounded-3xl border border-[#dceee6] bg-white p-6 sm:p-7 shadow-2xs space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-lg font-bold text-[#1e293b]">
                    Chọn mức ngân sách mong muốn
                  </h2>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#1e293b] cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Quay lại Bước 2
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {BUDGET_CARDS.map((card) => {
                    const active = budgetRange.preset === card.id;
                    return (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => {
                          setCustomBudgetInput("");
                          setBudgetRange({
                            preset: card.id,
                            min: card.min,
                            max: card.max,
                          });
                        }}
                        className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                          active
                            ? "border-[#1e293b] bg-[#1e293b] text-white"
                            : "border-[#dceee6] bg-[#f2fbf7]/60 text-[#1e293b] hover:border-[#1e293b]/40"
                        }`}
                      >
                        <div className="text-sm font-bold">{card.label}</div>
                        <div
                          className={`mt-1 text-[11px] ${
                            active ? "text-slate-300" : "text-slate-500"
                          }`}
                        >
                          {card.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-2xl border border-[#dceee6] bg-[#f2fbf7]/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <label
                      htmlFor="custom-budget-input"
                      className="text-xs font-bold text-[#1e293b] block"
                    >
                      Hoặc nhập trực tiếp mức giá tối đa bạn muốn (VNĐ):
                    </label>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Ví dụ: gõ 350000 nếu bạn muốn tìm sản phẩm tối đa 350.000đ.
                    </p>
                  </div>
                  <div className="relative sm:w-56">
                    <input
                      id="custom-budget-input"
                      type="text"
                      inputMode="numeric"
                      value={customBudgetInput}
                      onChange={(e) => handleCustomBudgetChange(e.target.value)}
                      placeholder="VD: 350000"
                      className="w-full rounded-xl border border-slate-200 bg-white pl-3.5 pr-12 py-2.5 text-sm font-bold text-[#1e293b] placeholder:text-slate-400 focus:border-[#1e293b] focus:outline-none"
                    />
                    <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                      VNĐ
                    </span>
                  </div>
                </div>

                {errorMessage && (
                  <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs sm:text-sm font-medium text-rose-700">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={handleResetDiagnose}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#1e293b] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Làm lại
                  </button>
                  <button
                    type="button"
                    disabled={isAnalyzing}
                    onClick={handleRunAnalysis}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-[#1e293b] px-8 py-3.5 text-sm font-bold text-white hover:bg-[#334155] disabled:opacity-70 transition-colors cursor-pointer"
                  >
                    <Sparkles className="h-4 w-4 text-[#f07b62]" />
                    Bắt đầu phân tích
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* SILENT SASSY CRAB WALKING LOADER */}
          {isAnalyzing && <CrabWalkingLoader />}

          {/* RESULTS SECTION */}
          {!isAnalyzing && analysisResult && (
            <div ref={resultsRef} className="space-y-8 scroll-mt-24">
              <AnalysisReport result={analysisResult} />

              <RoutineSafetyPanel
                selectedProducts={selectedRoutineProducts}
                onRemoveProduct={(id) =>
                  setRoutineProductIds((prev) => prev.filter((item) => item !== id))
                }
                onResetToSafeDefault={handleResetRoutineToSafe}
                onAddComboToCart={addComboToCart}
                disableComboCart={isSevereMedical}
              />

              <section className="space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-[#dceee6] bg-white p-4 shadow-2xs">
                  <div>
                    <h2 className="text-lg font-bold text-[#1e293b]">
                      Sản phẩm Cá Mập đề xuất ({displayedProducts.length})
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Khách quan theo <strong>thành phần</strong>,{" "}
                      <strong>giá/10ml-10g</strong> và <strong>Trust Score</strong>.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-slate-500 inline-flex items-center gap-1 mr-1">
                      <SlidersHorizontal className="h-3.5 w-3.5" />
                      Sắp xếp:
                    </span>

                    <button
                      type="button"
                      onClick={() => setSortMode("match")}
                      className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        sortMode === "match"
                          ? "bg-[#1e293b] text-white"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      Phù hợp nhất
                    </button>

                    <button
                      type="button"
                      onClick={() => setSortMode("trust")}
                      className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        sortMode === "trust"
                          ? "bg-[#1e293b] text-white"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Trust Score cao nhất
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSortMode("budget");
                        setStrictBudgetOnly((prev) =>
                          sortMode === "budget" ? !prev : true
                        );
                      }}
                      className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        sortMode === "budget" || strictBudgetOnly
                          ? "bg-[#f07b62] text-white"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      <Wallet className="h-3.5 w-3.5" />
                      Đúng ngân sách
                      {strictBudgetOnly ? " (Đang lọc)" : ""}
                    </button>
                  </div>
                </div>

                {displayedProducts.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {displayedProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onSelect={setActiveProduct}
                        inRoutine={routineProductIds.includes(product.id)}
                        onToggleRoutine={toggleProductInRoutine}
                        onAddToCart={addToCart}
                        hideCartForMedical={shouldHideCartForProduct(product)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-2xl border border-[#dceee6] bg-white p-8 text-center">
                    <p className="text-sm font-semibold text-[#1e293b]">
                      Chưa có sản phẩm nào nằm đúng trong khoảng {formatVND(budgetRange.min)} – {formatVND(budgetRange.max)}.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setStrictBudgetOnly(false);
                        setSortMode("match");
                      }}
                      className="mt-4 inline-flex items-center rounded-xl bg-[#1e293b] px-4 py-2 text-xs font-semibold text-white hover:bg-[#334155] cursor-pointer"
                    >
                      Xem tất cả sản phẩm phù hợp
                    </button>
                  </div>
                )}
              </section>

              {/* CÁ SẤU: Cheerful Farewell */}
              <section className="rounded-3xl border border-[#dceee6] bg-white p-6 sm:p-7 flex flex-col sm:flex-row items-center gap-5 shadow-2xs">
                <MascotAvatar mascotId="ca-sau" size="lg" className="!rounded-3xl" />
                <div className="flex-1 text-center sm:text-left">
                  <span className="inline-flex rounded-full bg-[#f2fbf7] border border-[#cde8dc] px-3 py-0.5 text-[11px] font-bold text-[#1e293b]">
                    Chuyên viên Cá Sấu nhắn gửi
                  </span>
                  <p className="mt-2 text-base sm:text-lg font-bold text-[#1e293b] leading-relaxed">
                    &ldquo;Chúc bạn sớm tạm biệt nỗi lo về da nha! Kiên trì chăm sóc rồi da cũng bóng loáng như lưng Sấu!&rdquo;
                  </p>
                  <div className="mt-3 flex flex-wrap justify-center sm:justify-start gap-2">
                    <button
                      type="button"
                      onClick={handleResetDiagnose}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#f2fbf7] border border-[#dceee6] px-4 py-2 text-xs font-bold text-[#1e293b] hover:bg-[#e1f5ec] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Soi tình trạng khác
                    </button>
                    {totalCount > 0 && (
                      <button
                        type="button"
                        onClick={openCart}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e293b] px-4 py-2 text-xs font-bold text-white hover:bg-[#334155] transition-colors cursor-pointer"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                        Mở Giỏ hàng ({totalCount})
                      </button>
                    )}
                  </div>
                </div>
              </section>
            </div>
          )}
        </div>
      )}

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
      />
    </div>
  );
}
