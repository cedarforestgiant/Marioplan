import { Drop, HandCircle, Sheet } from "@/components/how/papers/parts";

const PATHS = ["Submit Medicare appeal", "Apply to the drug maker's Patient Assistance Program", "Switch to a plan that covers it"];
const RULE = 34; // ruled-line spacing on the index card

// An index-card shortlist of the paths to coverage, with the family's choice circled.
export default function MapPaths({ active, still }) {
  const p = { active, still };
  return (
    <Drop {...p}>
      <Sheet className="font-care"
        style={{ left: 20, top: 92, width: 400, height: 280, transform: "rotate(-1.5deg)" }}>
        <div className="absolute inset-0" aria-hidden="true"
          style={{ backgroundImage: `repeating-linear-gradient(to bottom, transparent 0 ${RULE - 1}px, hsl(var(--primary) / 0.14) ${RULE - 1}px ${RULE}px)`, backgroundPosition: "0 62px" }} />
        <div className="absolute inset-x-0 top-[60px] h-px bg-rose-300/70" aria-hidden="true" />
        <div className="relative px-7">
          <div className="flex h-[60px] items-end pb-2.5 text-[15px] font-semibold">Paths to coverage</div>
          <ol className="mt-[14px]">
            {PATHS.map((t, i) => (
              <li key={t} className="flex items-center gap-3 text-[15px] leading-snug" style={{ minHeight: RULE * 1.5 }}>
                <span className="w-4 shrink-0 self-start pt-[15px] text-muted-foreground tabular-nums">{i + 1}.</span>
                {i === 0
                  ? <HandCircle {...p} delay={0.6}><span className="font-medium">{t}</span></HandCircle>
                  : <span className="text-foreground/75">{t}</span>}
              </li>
            ))}
          </ol>
        </div>
      </Sheet>
    </Drop>
  );
}
