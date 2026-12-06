import { modelById } from "@/lib/models";
import { cn } from "@/lib/utils";

// Astro: golden-angle flower spiral. Opos: concentric rings. Ablit: stacked leaves.
export default function ModelLogo({ id, className }) {
  const m = modelById(id);
  return (
    <svg viewBox="0 0 24 24" className={cn("h-4 w-4 shrink-0", m.color, className)} aria-hidden="true">
      {id === "astro" &&
        Array.from({ length: 13 }, (_, i) => (
          <ellipse key={i} cx="12" cy={12 - (1.6 + i * 0.38)} rx={0.9 + i * 0.09} ry={1.4 + i * 0.17}
            transform={`rotate(${i * 137.5} 12 12)`} fill="currentColor" opacity={0.3 + i * 0.055} />
        ))}
      {id === "opos" && [10, 6.5, 3].map((r) => <circle key={r} cx="12" cy="12" r={r} fill="none" stroke="currentColor" strokeWidth="1.8" />)}
      {id === "ablit" && [5, 10, 15].map((y, i) => <rect key={y} x={4 + i * 2} y={y} width={16 - i * 4} height="3.6" rx="1.8" fill="currentColor" opacity={1 - i * 0.25} />)}
    </svg>
  );
}