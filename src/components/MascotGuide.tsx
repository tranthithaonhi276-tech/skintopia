import { MASCOTS, MascotId } from "@/data/mascots";
import { MascotAvatar } from "@/components/MascotAvatar";

interface MascotGuideProps {
  mascotId: MascotId;
  message?: string;
  stepLabel?: string;
}

export function MascotGuide({ mascotId, message, stepLabel }: MascotGuideProps) {
  const mascot = MASCOTS[mascotId];

  return (
    <div
      className={`rounded-2xl border ${mascot.accentBorder} ${mascot.accentBg} p-4 flex items-center gap-4 shadow-2xs`}
    >
      <MascotAvatar mascotId={mascotId} size="sm" />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold ${mascot.badgeBg}`}
          >
            {mascot.name}
          </span>
          <span className="text-xs font-medium text-slate-600">
            {mascot.role}
          </span>
          {stepLabel && (
            <span className="ml-auto hidden sm:inline-flex rounded-full bg-white/85 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 border border-slate-200/70">
              {stepLabel}
            </span>
          )}
        </div>
        <p className={`mt-1.5 text-sm leading-relaxed ${mascot.accentText}`}>
          {message || mascot.greetingDefault}
        </p>
      </div>
    </div>
  );
}
