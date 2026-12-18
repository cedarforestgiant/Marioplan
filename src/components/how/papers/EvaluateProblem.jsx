import { CASE } from "@/lib/caseData";
import { Drop, HandCircle, Highlight, Lines, Note, Sheet } from "@/components/how/papers/parts";

// A plan's denial notice, with a rejected pharmacy claim peeking out behind it.
export default function EvaluateProblem({ active, still }) {
  const p = { active, still };
  return (
    <>
      <Drop {...p} from={{ y: 30, x: 20, opacity: 0 }}>
        <Sheet className="px-5 pt-5 font-mono text-[10.5px] leading-[1.55] text-foreground/80"
          style={{ left: 250, top: 26, width: 170, height: 250, transform: "rotate(6deg)" }}>
          <div className="text-center font-medium tracking-[0.12em]">PHARMACY</div>
          <div className="mt-1 text-center text-foreground/50">Rx #0418822</div>
          <div className="my-3 border-t border-dashed border-foreground/25" />
          <div>{CASE.medication.split(" (")[0]} 50 mg</div>
          <div className="text-foreground/50">Qty 30 · 30 days</div>
          <div className="my-3 border-t border-dashed border-foreground/25" />
          <div className="mt-2">
            <HandCircle {...p} delay={1.1}>
              <span className="font-medium">CLAIM REJECTED</span>
            </HandCircle>
          </div>
          <div className="mt-2 text-foreground/50">Prior auth required</div>
        </Sheet>
      </Drop>

      <Drop {...p} delay={0.08}>
        <Sheet torn className="px-7 pb-10 pt-7 font-care"
          style={{ left: 14, top: 64, width: 330, height: 392, transform: "rotate(-2deg)" }}>
          <div className="flex items-center justify-between border-b border-border pb-3">
            <div className="flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/15 text-[11px] font-semibold text-primary">PC</span>
              <span className="text-[13px] font-medium">{CASE.insurer}</span>
            </div>
            <span className="font-mono text-[9.5px] text-muted-foreground">{CASE.denialRef}</span>
          </div>
          <div className="mt-4 text-[13.5px] font-semibold leading-snug">
            Notice of Denial of Medicare Prescription Drug Coverage
          </div>
          <Lines className="mt-4" widths={[92, 86, 60]} />
          <p className="mt-4 text-[13px] leading-[1.6]">
            <Highlight {...p}>{CASE.insurerQuote}</Highlight>
          </p>
          <Lines className="mt-4" widths={[90, 94, 72, 84, 40]} />
        </Sheet>
      </Drop>

      <Note {...p} delay={1.4} className="left-[262px] top-[330px] rotate-[-6deg]">
        what is the plan<br />asking for?
      </Note>
    </>
  );
}
