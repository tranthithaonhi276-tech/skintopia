import { MascotId } from "@/data/mascots";

interface MascotAvatarProps {
  mascotId: MascotId;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const SIZE_CLASS = {
  sm: "h-12 w-12",
  md: "h-16 w-16",
  lg: "h-24 w-24",
  xl: "h-32 w-32",
};

const MASCOT_IMAGE: Record<MascotId, { src: string; alt: string }> = {
  cua: {
    src: "/mascots/cua.jpg",
    alt: "Chuyên viên Cua đeo kính lúp",
  },
  "ca-map": {
    src: "/mascots/ca-map.jpg",
    alt: "Chuyên viên Cá Mập cầm máy tính bảng",
  },
  "ca-sau": {
    src: "/mascots/ca-sau.jpg",
    alt: "Chuyên viên Cá Sấu vui vẻ da bóng mịn",
  },
};

export function MascotAvatar({
  mascotId,
  size = "md",
  className = "",
}: MascotAvatarProps) {
  const info = MASCOT_IMAGE[mascotId];

  return (
    <div
      className={`${SIZE_CLASS[size]} shrink-0 overflow-hidden rounded-2xl bg-[#ebfbf5] border border-white/80 shadow-xs ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={info.src}
        alt={info.alt}
        draggable={false}
        className="h-full w-full object-cover select-none"
      />
    </div>
  );
}
