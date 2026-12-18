import { Copy, FileText, Send } from "lucide-react";
import { toast } from "sonner";
import { CASE, CRITERIA, SOURCES } from "@/lib/caseData";

const rowOf = (c) => c.after || c.before;

export default function BriefCard({ kase = CASE, criteria = CRITERIA, sources = SOURCES }) {
  const cites = (c) => rowOf(c).sources.map((id) => sources[id].short).join("; ");
  const copy = async () => {
    const text = [
      `Care team brief: prior authorization appeal for ${kase.medication}`,
      `To: ${kase.doctor}; ${kase.pharmacist}`,
      `Re: ${kase.insurer} denial ${kase.denialRef} (${kase.denialDate})`,
      ``,
      `Insurer's stated reason: "${kase.insurerQuote}"`,
      ``,
      `Plan criteria and supporting evidence:`,
      ...criteria.map((c, i) => `${i + 1}. ${c.label}\n   ${rowOf(c).note}\n   Source: ${cites(c)}`),
      ``,
      `Action requested by ${kase.appealDeadline}:`,
      `1. Double-check each criterion's evidence against its source, including ${kase.reviewNote}.`,
      `2. Confirm the denial reference and deadline above are correct.`,
      `3. Once everything checks out, submit the ${kase.appealType} to ${kase.insurer}, ref. ${kase.denialRef}.`,
    ].join("\n");
    await navigator.clipboard.writeText(text);
    toast.success("Brief copied");
  };
  return (
    <div className="rounded-xl border border-border bg-background overflow-hidden">
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-border bg-card">
        <div className="flex items-center gap-2 text-sm font-medium"><FileText className="h-4 w-4 text-primary" /> Care team brief</div>
        <button onClick={copy} className="inline-flex items-center gap-1.5 text-xs rounded-full border border-border px-3 py-1 hover:bg-secondary">
          <Copy className="h-3 w-3" /> Copy
        </button>
      </div>
      <div className="p-4 text-sm space-y-3">
        <div className="text-xs text-muted-foreground space-y-0.5">
          <div><span className="text-foreground">To:</span> {kase.doctor}; {kase.pharmacist}</div>
          <div><span className="text-foreground">Re:</span> {kase.insurer} denial {kase.denialRef} ({kase.denialDate})</div>
        </div>
        <div><span className="font-medium">Objection:</span> {kase.objectionShort}</div>
        <ol className="space-y-2">
          {criteria.map((c, i) => (
            <li key={c.label} className="text-xs leading-relaxed">
              <div className="font-medium text-foreground">{i + 1}. {c.label}</div>
              <div className="text-foreground/75">{rowOf(c).note}</div>
              <div className="text-primary">Source: {cites(c)}</div>
            </li>
          ))}
        </ol>
        <div className="rounded-lg border border-primary/30 bg-accent p-3.5">
          <div className="flex items-center gap-2 font-medium text-accent-foreground"><Send className="h-4 w-4" /> Action requested by {kase.appealDeadline}</div>
          <ol className="mt-2 space-y-1 text-xs text-foreground/80 list-decimal pl-4">
            <li>Double-check each criterion's evidence against its source, including {kase.reviewNote}.</li>
            <li>Confirm the denial reference and deadline above are correct.</li>
            <li>Once everything checks out, submit the {kase.appealType} to {kase.insurer}, ref. {kase.denialRef}.</li>
          </ol>
        </div>
      </div>
    </div>
  );
}