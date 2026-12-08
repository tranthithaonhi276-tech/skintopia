"use client";

/**
 * Hiệu ứng Cua loading: chú Cua 3D thật của bạn bò ngang chầm chậm qua lại
 * với ánh mắt liếc đanh đá đáng yêu — KHÔNG thêm dòng thoại.
 */
export function CrabWalkingLoader() {
  return (
    <section
      aria-live="polite"
      aria-label="Đang phân tích"
      className="rounded-3xl border border-[#dceee6] bg-[#ebfbf5] py-8 px-6 shadow-2xs"
    >
      <div className="relative mx-auto max-w-md h-28 overflow-hidden">
        {/* Subtle minimal track line */}
        <div className="absolute bottom-3 left-6 right-6 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#ef745c]/30 to-transparent" />

        {/* Real 3D sassy Crab walking sideways slowly */}
        <div className="absolute bottom-3 w-24 h-24 crab-slow-scuttle">
          <div className="w-full h-full crab-gentle-step">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/mascots/cua.jpg"
              alt="Chuyên viên Cua đang kiểm tra"
              draggable={false}
              className="h-full w-full object-contain rounded-2xl mix-blend-multiply select-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
