"use client";

import { useEffect, useState } from "react";
import { Play, Pause, RotateCcw, Sparkles, ShieldAlert, SearchCheck } from "lucide-react";

const SCENES = [
  {
    id: 0,
    tag: "Cảnh 1 / 4",
    title: "Nỗi lòng của Mượt",
    subtitle:
      "Mượt từng có làn da sần sùi, thô ráp và luôn buồn rầu, mất tự tin vì khuyết điểm của mình giữa hàng trăm lời quảng cáo mâu thuẫn.",
    durationMs: 4600,
  },
  {
    id: 1,
    tag: "Cảnh 2 / 4",
    title: "Cú lừa từ phe phản diện Cự Cãi",
    subtitle:
      "Cự Cãi — một 'chuyên viên sale giàu kinh nghiệm' của phe phản diện — xuất hiện chào mời bán hàng tồn kho bằng seeding bẩn, bất chấp làn da Mượt thực sự cần gì.",
    durationMs: 4800,
  },
  {
    id: 2,
    tag: "Cảnh 3 / 4",
    title: "Shark phân tích logic & vạch trần sự thật",
    subtitle:
      "Thấy bạn thân bị Cự Cãi scam, Shark dùng tư duy logic soi từng dòng thành phần, chỉ ra lỗi sai khoa học và tìm giải pháp thực sự hợp với làn da Mượt.",
    durationMs: 4800,
  },
  {
    id: 3,
    tag: "Cảnh 4 / 4",
    title: "Chuyến xe tới vùng đất Skintopia",
    subtitle:
      "Shark tạo ra thế giới Skintopia — và cả 3 (Mượt, Shark cùng Cự Cãi đã hoàn lương) cùng lên chuyến xe đến vùng đất nơi cả bạn và làn da đều được lắng nghe và thấu hiểu.",
    durationMs: 6000,
  },
];

export function SkintopiaStoryVideo() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setTimeout(() => {
      setSceneIdx((prev) => (prev + 1) % SCENES.length);
    }, SCENES[sceneIdx].durationMs);
    return () => clearTimeout(timer);
  }, [sceneIdx, isPlaying]);

  const current = SCENES[sceneIdx];

  return (
    <div className="rounded-3xl border border-[#dceee6] bg-white overflow-hidden shadow-sm">
      {/* 16:9 Animated Visual Stage */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br from-[#e7f8f1] via-[#f2fbf7] to-[#fff4ef] flex flex-col justify-between p-5 sm:p-8">
        {/* Top bar */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-[#dceee6] px-3 py-1 text-[11px] font-bold text-[#1e293b] shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-[#f07b62] animate-pulse" />
            {current.tag} · Câu chuyện Skintopia
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? "Tạm dừng" : "Phát tiếp"}
              className="inline-flex items-center gap-1 rounded-full bg-[#1e293b]/90 px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#1e293b] cursor-pointer"
            >
              {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              {isPlaying ? "Tạm dừng" : "Phát"}
            </button>
            <button
              type="button"
              onClick={() => {
                setSceneIdx(0);
                setIsPlaying(true);
              }}
              aria-label="Xem lại từ đầu"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 border border-[#dceee6] text-[#1e293b] hover:bg-white cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Center Animated Scene Content */}
        <div className="relative z-10 flex-1 flex items-center justify-center py-3">
          {/* SCENE 1: Mượt buồn rầu về làn da sần sùi */}
          {sceneIdx === 0 && (
            <div className="flex flex-col sm:flex-row items-center gap-5 animate-fade-in">
              <div className="relative">
                <div className="h-28 w-28 sm:h-36 sm:w-36 rounded-3xl overflow-hidden border-4 border-white shadow-md bg-[#ebfbf5] grayscale-[25%]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/mascots/ca-sau.jpg"
                    alt="Mượt buồn rầu về làn da sần sùi"
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="absolute -top-2 -right-2 rounded-full bg-slate-700 px-2.5 py-1 text-[10px] font-bold text-white shadow-sm">
                  Da sần sùi, buồn quá...
                </span>
              </div>
              <div className="max-w-sm text-center sm:text-left bg-white/90 backdrop-blur-xs rounded-2xl border border-[#dceee6] p-4 shadow-2xs">
                <p className="text-xs font-bold text-[#7bc47f] uppercase">Mượt (Cá Sấu)</p>
                <p className="mt-1 text-sm font-semibold text-[#1e293b]">
                  &ldquo;Mình muốn da khỏe mịn hơn nhưng lên mạng đâu đâu cũng thấy quảng cáo quá đà, chẳng biết tin ai...&rdquo;
                </p>
              </div>
            </div>
          )}

          {/* SCENE 2: Cự Cãi sale tồn kho bất chấp nhu cầu */}
          {sceneIdx === 1 && (
            <div className="flex flex-col sm:flex-row items-center gap-5">
              <div className="h-24 w-24 sm:h-28 sm:w-28 rounded-3xl overflow-hidden border-4 border-white shadow-sm bg-[#ebfbf5] opacity-85">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/mascots/ca-sau.jpg"
                  alt="Mượt bối rối"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="relative">
                <div className="h-28 w-28 sm:h-36 sm:w-36 rounded-3xl overflow-hidden border-4 border-[#f07b62] shadow-md bg-[#ebfbf5]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/mascots/cua.jpg"
                    alt="Cự Cãi chào hàng tồn kho"
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="absolute -top-2.5 -left-3 inline-flex items-center gap-1 rounded-full bg-[#f07b62] px-2.5 py-1 text-[10px] font-bold text-white shadow-sm">
                  <ShieldAlert className="h-3 w-3" />
                  Sale tồn kho!
                </span>
              </div>

              <div className="max-w-xs text-center sm:text-left bg-white/95 rounded-2xl border border-orange-200 p-4 shadow-2xs">
                <p className="text-xs font-bold text-[#f07b62] uppercase">
                  Cự Cãi (Khi còn ở phe phản diện)
                </p>
                <p className="mt-1 text-sm font-semibold text-[#1e293b]">
                  &ldquo;Mua đại hũ tồn kho này đi, da nào bôi chẳng giống nhau! Review 5 sao đầy mạng kìa!&rdquo;
                </p>
              </div>
            </div>
          )}

          {/* SCENE 3: Shark phân tích khoa học & vạch trần lỗi sai */}
          {sceneIdx === 2 && (
            <div className="flex flex-col sm:flex-row items-center gap-5">
              <div className="relative">
                <div className="h-28 w-28 sm:h-36 sm:w-36 rounded-3xl overflow-hidden border-4 border-[#1e293b] shadow-lg bg-[#ebfbf5]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/mascots/ca-map.jpg"
                    alt="Shark phân tích khoa học"
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap inline-flex items-center gap-1 rounded-full bg-[#1e293b] px-2.5 py-0.5 text-[10px] font-bold text-white">
                  <SearchCheck className="h-3 w-3 text-[#7bc47f]" />
                  Phân tích INCI
                </span>
              </div>

              <div className="max-w-sm text-center sm:text-left bg-white/95 rounded-2xl border border-[#dceee6] p-4 shadow-sm">
                <p className="text-xs font-bold text-[#1e293b] uppercase">
                  Shark (Bạn thân thông minh của Mượt)
                </p>
                <p className="mt-1 text-sm font-semibold text-[#1e293b]">
                  &ldquo;Khoan đã Mượt! Bảng thành phần này không hợp da cậu và toàn seeding ảo. Để tớ phân tích khoa học và dựng nên một nơi thật sự minh bạch cho mọi người!&rdquo;
                </p>
              </div>
            </div>
          )}

          {/* SCENE 4: Cả 3 lên chuyến xe tới vùng đất Skintopia */}
          {sceneIdx === 3 && (
            <div className="w-full max-w-2xl flex flex-col items-center space-y-4">
              {/* Road-trip Van carrying all 3 characters into Skintopia */}
              <div className="w-full overflow-hidden py-2">
                <div className="animate-van-drive flex flex-col items-center">
                  <div className="animate-van-bounce relative rounded-3xl border-2 border-[#1e293b] bg-white px-5 py-3 shadow-lg flex items-center gap-3">
                    <span className="hidden sm:inline-flex rounded-full bg-[#f07b62] px-2.5 py-1 text-[10px] font-extrabold text-white">
                      CHUYẾN XE SKINTOPIA
                    </span>
                    <div className="flex items-center -space-x-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/mascots/ca-map.jpg"
                        alt="Shark lái xe"
                        className="h-14 w-14 sm:h-16 sm:w-16 rounded-2xl border-2 border-white object-cover shadow-xs"
                      />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/mascots/ca-sau.jpg"
                        alt="Mượt vui vẻ"
                        className="h-14 w-14 sm:h-16 sm:w-16 rounded-2xl border-2 border-white object-cover shadow-xs"
                      />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/mascots/cua.jpg"
                        alt="Cự Cãi đã hoàn lương"
                        className="h-14 w-14 sm:h-16 sm:w-16 rounded-2xl border-2 border-white object-cover shadow-xs"
                      />
                    </div>
                    {/* Van wheels */}
                    <span className="absolute -bottom-2.5 left-8 h-5 w-5 rounded-full bg-[#1e293b] border-2 border-slate-300" />
                    <span className="absolute -bottom-2.5 right-8 h-5 w-5 rounded-full bg-[#1e293b] border-2 border-slate-300" />
                  </div>
                  <div className="mt-3 h-[2px] w-72 sm:w-96 rounded-full bg-gradient-to-r from-transparent via-[#1e293b]/30 to-transparent" />
                </div>
              </div>

              <div className="text-center space-y-1">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#1e293b] px-4 py-1 text-xs font-extrabold text-white tracking-wide">
                  <Sparkles className="h-3.5 w-3.5 text-[#f07b62]" />
                  CHÀO MỪNG ĐẾN VỚI SKINTOPIA
                </div>
                <p className="text-sm sm:text-base font-bold text-[#1e293b]">
                  &ldquo;Skintopia – nơi cả bạn và làn da đều được lắng nghe và thấu hiểu.&rdquo;
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Caption & Scene Progress Dots */}
        <div className="relative z-10 space-y-3">
          <div className="rounded-2xl bg-white/90 backdrop-blur-xs border border-[#dceee6] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-[#1e293b]">{current.title}</p>
              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                {current.subtitle}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {SCENES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSceneIdx(idx)}
                aria-label={`Chuyển sang ${s.title}`}
                className="group py-1 cursor-pointer"
              >
                <div
                  className={`h-1.5 w-full rounded-full transition-colors ${
                    idx === sceneIdx
                      ? "bg-[#1e293b]"
                      : idx < sceneIdx
                      ? "bg-[#7bc47f]"
                      : "bg-[#dceee6] group-hover:bg-slate-300"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
