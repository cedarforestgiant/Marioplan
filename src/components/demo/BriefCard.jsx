import { Copy, FileText } from "lucide-react";
import { toast } from "sonner";
import { CASE, POINTS } from "@/lib/caseData";

const briefText = () =>
  [
    `Care team brief: coverage appeal for ${CASE.medication}`,
    ``,
    `Insurer's stated reason: "${CASE.insurerQuote}"`,
    ``,
    `Supporting evidence from prior records (not in original request):`,
    ...POINTS.map((p) => `- ${p.text} [Record ${p.source}]`),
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
      <div className="p-4 text-sm space-y-2">
        <div className="text-muted-foreground text-xs">To: U.S. treating physician, clinical pharmacist</div>
        <div><span className="font-medium">Objection:</span> medication not shown to be preferred.</div>
        <ul className="space-y-1 text-foreground/80">
          {POINTS.map((p) => <li key={p.label}>· {p.label} <span className="font-mono text-[10px] text-primary">[{p.source}]</span></li>)}
        </ul>
      </div>
    </div>
  );
}