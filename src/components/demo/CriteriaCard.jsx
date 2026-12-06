import { useState } from "react";
import { CheckCircle2, CircleDashed, FileText, Globe2 } from "lucide-react";
import { CRITERIA, SOURCES } from "@/lib/caseData";
import { cn } from "@/lib/utils";

export default function CriteriaCard({ after, criteria = CRITERIA, sources = SOURCES }) {
  const [open, setOpen] = useState(null);
  const met = criteria.filter((c) => (after && c.after) || c.before.met).length;
  return (
    <div className="rounded-xl border border-border bg-background divide-y divide-border">
      <div className="px-4 py-2.5 text-xs font-medium text-muted-foreground">
        Prior authorization criteria: {met} of {criteria.length} met
      </div>
      {criteria.map((c, i) => {
        const row = after && c.after ? { met: true, ...c.after, isNew: true } : c.before;
        const openSrc = open?.i === i ? sources[open.id] : null;
        return (
          <div key={c.label} className={cn("px-4 py-3", row.isNew && "bg-accent/50")}>
            <div className="flex gap-2.5">
              {row.met ? <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" /> : <CircleDashed className="h-4 w-4 text-amber-600 mt-0.5 shrink-0" />}
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium">{c.label}</div>
                <p className={cn("text-xs mt-0.5 leading-relaxed", row.met ? "text-foreground/75" : "text-amber-800")}>{row.note}</p>
                {row.sources && (
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {row.sources.map((id) => {
                      const s = sources[id];
                      const Icon = s.abroad ? Globe2 : FileText;
                      return (
                        <button key={id} onClick={() => setOpen(open?.i === i && open.id === id ? null : { i, id })}
                          className={cn("inline-flex items-center gap-1 text-[11px] rounded border bg-card px-1.5 py-0.5 transition",
                            s.abroad ? "border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground")}>
                          <Icon className="h-3 w-3" />{s.short}
                        </button>
                      );
                    })}
                  </div>
                )}
                {openSrc && (
                  <div className="mt-2 rounded-lg bg-card border border-border p-2.5 text-xs">
                    <div className="text-muted-foreground">{openSrc.origin}</div>
                    <p className="mt-1 italic text-foreground/80">“{openSrc.excerpt}”</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}