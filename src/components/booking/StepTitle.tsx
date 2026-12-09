export function StepTitle({
  label,
  hint,
}: {
  label: string;
  hint?: string;
}) {
  return (
    <div className="mb-2.5 flex items-end justify-between gap-2">
      <h2 className="text-[13px] font-bold text-white">{label}</h2>
      {hint ? <span className="text-[10px] text-muted">{hint}</span> : null}
    </div>
  );
}
