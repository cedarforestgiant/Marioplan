import { CASE } from "@/lib/caseData";
import { FileX } from "lucide-react";

const TIMELINE = [
  { label: "Initial coverage request", by: "Submitted by the U.S. care team", status: "Denied" },
  { label: "First appeal", by: "Written by a specialty pharmacist at a major academic medical center", status: "Denied" },
];

export default function DenialStep() {
  return (
    <div className="grid md:grid-cols-[1fr_1.2fr] gap-10">
      <div>
        <p className="text-lg leading-relaxed text-foreground/80">
          {CASE.patient} needed <strong className="font-medium text-foreground">{CASE.medication}</strong>, a {CASE.tier.toLowerCase()} medication
          that can cost tens of thousands of dollars a year. His family was facing that cost with no clear path forward.
        </p>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          This is the moment Marioplan is built for: a family holding a denial letter, a skilled care team, and a decision that seems final.
        </p>
      </div>
      <ol className="space-y-4">
        {TIMELINE.map((t) => (
          <li key={t.label} className="rounded-xl border border-border bg-background p-5 flex items-start gap-4">
            <FileX className="h-5 w-5 text-amber-700 mt-0.5 shrink-0" />
            <div className="flex-1">
              <div className="flex items-center justify-between gap-3">
                <span className="font-medium">{t.label}</span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] px-2 py-1 rounded bg-amber-50 text-amber-800 border border-amber-200">{t.status}</span>
              </div>
              <div className="text-sm text-muted-foreground mt-1">{t.by}</div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}