"use client";

import { Wallet } from "lucide-react";
import { BudgetPreset, BudgetRange } from "@/types/derma";
import { formatVND } from "@/lib/format";

interface BudgetSelectorProps {
  value: BudgetRange;
  onChange: (value: BudgetRange) => void;
}

const PRESETS: { id: BudgetPreset; label: string; sub: string; min: number; max: number }[] = [
  { id: "all", label: "Tất cả mức giá", sub: "0đ – 1.500k", min: 0, max: 1500000 },
  { id: "budget", label: "Bình dân", sub: "< 200.000đ", min: 0, max: 200000 },
  { id: "mid", label: "Tầm trung", sub: "200k – 500k", min: 200000, max: 500000 },
  { id: "premium", label: "Cao cấp", sub: "> 500.000đ", min: 500000, max: 1500000 },
];

export function BudgetSelector({ value, onChange }: BudgetSelectorProps) {
  const handlePresetClick = (preset: (typeof PRESETS)[number]) => {
    onChange({
      preset: preset.id,
      min: preset.min,
      max: preset.max,
    });
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <label className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
          <Wallet className="h-4 w-4 text-teal-600" />
          Mức ngân sách mong muốn (VNĐ)
        </label>
        <span className="rounded-full bg-teal-50 border border-teal-200/80 px-2.5 py-0.5 text-xs font-semibold text-teal-800">
          {formatVND(value.min)} – {formatVND(value.max)}
        </span>
      </div>

      {/* Preset buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {PRESETS.map((preset) => {
          const active = value.preset === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => handlePresetClick(preset)}
              className={`rounded-xl border px-3 py-2 text-left transition-all cursor-pointer ${
                active
                  ? "border-teal-600 bg-teal-600 text-white shadow-sm shadow-teal-600/20"
                  : "border-slate-200 bg-white text-slate-700 hover:border-teal-300 hover:bg-teal-50/40"
              }`}
            >
              <div className="text-xs font-semibold">{preset.label}</div>
              <div
                className={`text-[11px] mt-0.5 ${
                  active ? "text-teal-100" : "text-slate-500"
                }`}
              >
                {preset.sub}
              </div>
            </button>
          );
        })}
      </div>

      {/* Custom dual sliders */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-200/70">
        <div>
          <div className="flex justify-between text-[11px] text-slate-600 mb-1.5">
            <span>Giá tối thiểu</span>
            <span className="font-semibold text-slate-800">{formatVND(value.min)}</span>
          </div>
          <input
            type="range"
            aria-label="Giá tối thiểu"
            min={0}
            max={1200000}
            step={25000}
            value={value.min}
            onChange={(e) => {
              const nextMin = Number(e.target.value);
              onChange({
                preset: "custom",
                min: Math.min(nextMin, value.max - 50000),
                max: value.max,
              });
            }}
            className="w-full derma-range"
          />
        </div>

        <div>
          <div className="flex justify-between text-[11px] text-slate-600 mb-1.5">
            <span>Giá tối đa</span>
            <span className="font-semibold text-slate-800">{formatVND(value.max)}</span>
          </div>
          <input
            type="range"
            aria-label="Giá tối đa"
            min={100000}
            max={1500000}
            step={25000}
            value={value.max}
            onChange={(e) => {
              const nextMax = Number(e.target.value);
              onChange({
                preset: "custom",
                min: value.min,
                max: Math.max(nextMax, value.min + 50000),
              });
            }}
            className="w-full derma-range"
          />
        </div>
      </div>
    </div>
  );
}
