import { useState } from "react";
import { POINTS, RECORDS } from "@/lib/caseData";

export default function EvidenceCard() {
  const [open, setOpen] = useState(null);
  return (
    <ul className="space-y-2">
      {POINTS.map((p, i) => {
        const rec = RECORDS.find((r) => r.id === p.source);
        return (
          <li key={p.label} className="rounded-xl border border-primary/20 bg-accent/50 p-3.5">
            <div className="flex items-start justify-between gap-3">
              <span className="text-sm font-medium">{p.label}</span>
              <button onClick={() => setOpen(open === i ? null : i)}
                className="font-mono text-[10px] shrink-0 rounded border border-primary/30 bg-card px-1.5 py-0.5 text-primary hover:bg-primary hover:text-primary-foreground transition">
                Record {p.source}
              </button>
            </div>
            <p className="mt-1 text-sm text-foreground/75 leading-relaxed">{p.text}</p>
            {open === i && (
              <div className="mt-2 rounded-lg bg-card border border-border p-2.5 text-xs">
                <div className="text-muted-foreground">{rec.title} · {rec.origin}</div>
                <p className="mt-1 italic text-foreground/80">“{rec.excerpt}”</p>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}