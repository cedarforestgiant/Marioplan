import { Copy, FileText } from "lucide-react";
import { toast } from "sonner";
import { CASE, CRITERIA } from "@/lib/caseData";

const src = (s) => (s.length === 1 ? `Record ${s}` : s);
const rowOf = (c) => c.after || c.before;

const briefText = () =>
  [
    `Care team brief: prior authorization appeal for ${CASE.medication}`,
    ``,
    `Insurer's stated reason: "${CASE.insurerQuote}"`,
    ``,
    `Plan criteria and supporting evidence:`,
    ...CRITERIA.map((c, i) => `${i + 1}. ${c.label}\n   ${rowOf(c).note} [${rowOf(c).sources.map(src).join(", ")}]`),
    ``,
    `For clinician review. Use only what you judge accurate and appropriate.`,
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
        <div className="text-muted-foreground text-xs">To: U.S. treating physician, clinical pharmacist · Re: {CASE.medication}</div>
        <div><span className="font-medium">Objection:</span> not shown to be preferred over formulary alternatives (Alvaiz, Doptelet).</div>
        <ol className="space-y-2">
          {CRITERIA.map((c, i) => (
            <li key={c.label} className="text-xs leading-relaxed">
              <div className="font-medium text-foreground">{i + 1}. {c.label}</div>
              <div className="text-foreground/75">{rowOf(c).note} <span className="font-mono text-[10px] text-primary">[{rowOf(c).sources.map(src).join(", ")}]</span></div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}