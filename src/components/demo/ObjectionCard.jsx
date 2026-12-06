import { CASE } from "@/lib/caseData";

export default function ObjectionCard({ kase = CASE }) {
  return (
    <div className="rounded-xl border border-border bg-background p-4">
      <div className="text-xs font-medium text-muted-foreground">{kase.insurer}, denial {kase.denialRef}, {kase.denialDate}</div>
      <p className="mt-2 text-sm italic border-l-2 border-amber-300 pl-3 text-foreground/80">“{kase.insurerQuote}”</p>
      <div className="mt-3 rounded-lg bg-accent px-3 py-2.5">
        <div className="text-xs font-medium text-accent-foreground">Question to answer</div>
        <div className="text-sm font-medium mt-0.5">{kase.question ?? "Why is Promacta preferred over Alvaiz or Doptelet for him?"}</div>
      </div>
    </div>
  );
}