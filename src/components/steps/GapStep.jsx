import { CASE } from "@/lib/caseData";

export default function GapStep() {
  return (
    <div className="max-w-3xl">
      <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">From the insurer's denial letter</div>
      <blockquote className="mt-4 font-heading text-3xl sm:text-4xl leading-snug tracking-tight">
        “{CASE.insurerQuote}”
      </blockquote>
      <div className="mt-10 rounded-xl bg-accent border border-primary/20 p-6">
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">The question the appeal must answer</div>
        <p className="mt-2 text-xl font-medium">Why is this medication the preferred choice for this patient?</p>
        <p className="mt-3 text-sm text-accent-foreground/80 leading-relaxed">
          Not every denial is about missing evidence. This one named a specific gap — and a specific gap can be investigated.
        </p>
      </div>
    </div>
  );
}