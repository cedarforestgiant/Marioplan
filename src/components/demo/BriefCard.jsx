import { Copy, FileText, Send } from "lucide-react";
import { toast } from "sonner";
import { CASE, CRITERIA, SOURCES } from "@/lib/caseData";

const rowOf = (c) => c.after || c.before;
const cites = (c) => rowOf(c).sources.map((id) => SOURCES[id].short).join("; ");
const CTA = `Action requested: review the cited evidence, include what you judge accurate and appropriate in your letters, and submit a Level 2 appeal / formulary exception request to ${CASE.insurer} (ref. ${CASE.denialRef}) by ${CASE.appealDeadline}.`;

const briefText = () =>
  [
    `Care team brief: prior authorization appeal for ${CASE.medication}`,
    `To: ${CASE.doctor}; ${CASE.pharmacist}`,
    `Re: ${CASE.insurer} Level 1 appeal denial ${CASE.denialRef} (${CASE.denialDate})`,
    ``,
    `Insurer's stated reason: "${CASE.insurerQuote}"`,
    ``,
    `Plan criteria and supporting evidence:`,
    ...CRITERIA.map((c, i) => `${i + 1}. ${c.label}\n   ${rowOf(c).note}\n   Source: ${cites(c)}`),
    ``,
    CTA,
  ].join("\n");

export default function BriefCard() {
  const copy = async () => {
    await navigator.clipboard.writeText(briefText());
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
          <div><span className="text-foreground">To:</span> {CASE.doctor}; {CASE.pharmacist}</div>
          <div><span className="text-foreground">Re:</span> {CASE.insurer} denial {CASE.denialRef} ({CASE.denialDate})</div>
        </div>
        <div><span className="font-medium">Objection:</span> not shown to be preferred over formulary alternatives (Alvaiz, Doptelet).</div>
        <ol className="space-y-2">
          {CRITERIA.map((c, i) => (
            <li key={c.label} className="text-xs leading-relaxed">
              <div className="font-medium text-foreground">{i + 1}. {c.label}</div>
              <div className="text-foreground/75">{rowOf(c).note}</div>
              <div className="text-primary">Source: {cites(c)}</div>
            </li>
          ))}
        </ol>
        <div className="rounded-lg border border-primary/30 bg-accent p-3.5">
          <div className="flex items-center gap-2 font-medium text-accent-foreground"><Send className="h-4 w-4" /> Action requested by {CASE.appealDeadline}</div>
          <ol className="mt-2 space-y-1 text-xs text-foreground/80 list-decimal pl-4">
            <li>Review the cited passages and the 3 attached Clínica Santa María reports.</li>
            <li>Include what you judge accurate and appropriate in your letter of medical necessity and appeal letter.</li>
            <li>Submit a Level 2 appeal / formulary exception request to {CASE.insurer}, ref. {CASE.denialRef}.</li>
          </ol>
        </div>
      </div>
    </div>
  );
}