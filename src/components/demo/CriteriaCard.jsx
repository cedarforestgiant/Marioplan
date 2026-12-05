import { useState } from "react";
import { CheckCircle2, CircleDashed } from "lucide-react";
import { CRITERIA, RECORDS } from "@/lib/caseData";
import { cn } from "@/lib/utils";

export default function CriteriaCard({ after }) {
  const [open, setOpen] = useState(null);
  return (
    <div className="rounded-xl border border-border bg-background divide-y divide-border">
      <div className="px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
        Prior authorization criteria · {after ? "5 of 5" : "2 of 5"} met
      </div>
      {CRITERIA.map((c, i) => {
        const row = after && c.after ? { met: true, ...c.after, isNew: true } : c.before;
        return (
          <div key={c.label} className={cn("px-4 py-3", row.isNew && "bg-accent/50")}>
            <div className="flex gap-2.5">
              {row.met ? <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" /> : <CircleDashed className="h-4 w-4 text-amber-600 mt-0.5 shrink-0" />}
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium">{c.label}</div>
                <p className={cn("text-xs mt-0.5 leading-relaxed", row.met ? "text-foreground/75" : "text-amber-800")}>{row.note}</p>
                {row.sources && (
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {row.sources.map((s) => {
                      const rec = RECORDS.find((r) => r.id === s);
                      if (!rec) return <span key={s} className="font-mono text-[10px] rounded border border-border bg-card px-1.5 py-0.5 text-muted-foreground">{s}</span>;
                      const key = `${i}-${s}`;
                      return (
                        <button key={s} onClick={() => setOpen(open === key ? null : key)}
                          className="font-mono text-[10px] rounded border border-primary/30 bg-card px-1.5 py-0.5 text-primary hover:bg-primary hover:text-primary-foreground transition">
                          Record {s} · abroad
                        </button>
                      );
                    })}
                  </div>
                )}
                {open?.startsWith(`${i}-`) && (() => {
                  const rec = RECORDS.find((r) => r.id === open.split("-")[1]);
                  return (
                    <div className="mt-2 rounded-lg bg-card border border-border p-2.5 text-xs">
                      <div className="text-muted-foreground">{rec.title} · {rec.years}</div>
                      <p className="mt-1 italic text-foreground/80">“{rec.excerpt}”</p>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}