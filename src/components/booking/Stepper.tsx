import { cn } from "@/lib/utils";

const STEPS = ["Jadwal", "Ruangan", "Tambahan", "Ringkasan"] as const;

export function Stepper({ step }: { step: 1 | 2 | 3 | 4 }) {
  return (
    <div className="border-b border-white/5 px-5 py-3">
      <div className="flex gap-1.5">
        {STEPS.map((label, index) => {
          const number = index + 1;
          const active = number === step;
          const done = number < step;
          return (
            <div key={label} className="flex-1">
              <div
                className={cn(
                  "h-1 rounded-full transition-colors",
                  active
                    ? "bg-gradient-to-r from-[#ff3d68] to-[#d61b44]"
                    : done
                      ? "bg-primary/50"
                      : "bg-white/10",
                )}
              />
              <p
                className={cn(
                  "mt-1.5 text-[9px] font-medium transition-colors",
                  active ? "text-white" : done ? "text-primary-soft/80" : "text-muted/70",
                )}
              >
                {label}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
