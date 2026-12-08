"use client";

import { useRef, useState } from "react";
import { UploadCloud, X, RefreshCw, Image as ImageIcon, CheckCircle2, Lock } from "lucide-react";
import { ImageMetadata } from "@/types/derma";

export interface UploadedImageState {
  previewUrl: string;
  metadata: ImageMetadata;
}

interface ImageUploaderProps {
  value: UploadedImageState | null;
  onChange: (value: UploadedImageState | null) => void;
}

export function ImageUploader({ value, onChange }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = (file: File | undefined) => {
    setError(null);
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Vui lòng chọn tệp hình ảnh (JPG, PNG, WEBP).");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("Dung lượng ảnh tối đa 10MB. Vui lòng chọn ảnh nhẹ hơn.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const previewUrl = typeof reader.result === "string" ? reader.result : "";
      onChange({
        previewUrl,
        metadata: {
          hasImage: true,
          fileName: file.name,
          fileSize: file.size,
          mimeType: file.type,
        },
      });
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    handleFile(file);
  };

  const formatSize = (bytes?: number) => {
    if (!bytes) return "";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
          <ImageIcon className="h-4 w-4 text-teal-600" />
          Ảnh vùng da cần kiểm tra
          <span className="text-xs font-normal text-slate-400">(Tùy chọn)</span>
        </label>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          handleFile(e.target.files?.[0]);
          e.target.value = "";
        }}
      />

      {value ? (
        <div className="relative flex-1 min-h-[240px] rounded-2xl border border-teal-200 bg-teal-50/30 p-3 flex flex-col justify-between overflow-hidden">
          <div className="relative w-full h-52 sm:h-60 rounded-xl overflow-hidden bg-slate-100 border border-slate-200/70">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={value.previewUrl}
              alt="Ảnh vùng da tải lên"
              className="h-full w-full object-cover"
            />
            <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-teal-700/90 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Đã tải ảnh
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-slate-700">
                {value.metadata.fileName}
              </p>
              <p className="text-[11px] text-slate-500">
                {formatSize(value.metadata.fileSize)}
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="inline-flex items-center gap-1 rounded-lg border border-teal-200 bg-white px-2.5 py-1.5 text-xs font-medium text-teal-700 hover:bg-teal-50 transition-colors cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Đổi ảnh
              </button>
              <button
                type="button"
                onClick={() => onChange(null)}
                className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-white px-2.5 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
                Xóa
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div
          role="button"
          tabIndex={0}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`flex-1 min-h-[240px] rounded-2xl border-2 border-dashed p-6 flex flex-col items-center justify-center text-center transition-all cursor-pointer ${
            isDragging
              ? "border-teal-500 bg-teal-50/70 scale-[1.01]"
              : "border-teal-200/90 bg-teal-50/25 hover:border-teal-400 hover:bg-teal-50/50"
          }`}
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm border border-teal-100 text-teal-600 mb-3">
            <UploadCloud className="h-7 w-7" />
          </div>
          <p className="text-sm font-semibold text-slate-800">
            Kéo thả ảnh vào đây hoặc nhấn để chọn
          </p>
          <p className="mt-1 text-xs text-slate-500 max-w-xs leading-relaxed">
            Chụp rõ vùng da mặt, da đầu, kẽ tay hoặc gót chân dưới ánh sáng tự nhiên (JPG, PNG, WEBP – tối đa 10MB)
          </p>
          <span className="mt-4 inline-flex items-center rounded-xl bg-white px-3.5 py-1.5 text-xs font-semibold text-teal-700 border border-teal-200 shadow-xs">
            Chọn ảnh từ thiết bị
          </span>
        </div>
      )}

      {error && <p className="mt-2 text-xs font-medium text-rose-600">{error}</p>}

      <div className="mt-2.5 flex items-center gap-1.5 rounded-xl bg-emerald-50/70 border border-emerald-200/70 px-3 py-2 text-[11px] text-emerald-900">
        <Lock className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
        <span>
          <strong>Cam kết bảo mật:</strong> Ảnh vùng da được xóa tự động ngay sau khi quét, không lưu trữ trên máy chủ.
        </span>
      </div>
    </div>
  );
}
