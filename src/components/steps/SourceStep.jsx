import { motion } from "framer-motion";
import { Globe2 } from "lucide-react";
import { RECORDS } from "@/lib/caseData";

export default function SourceStep() {
  return (
    <div>
      <p className="text-lg leading-relaxed text-foreground/80 max-w-3xl">
        Before moving to the U.S., he had years of treatment abroad. Those records held his prior treatment history and his
        original doctor's rationale, but <strong className="font-medium text-foreground">they were never part of the coverage request.</strong>
      </p>
      <div className="mt-8 grid md:grid-cols-3 gap-4">
        {RECORDS.map((r, i) => (
          <motion.div key={r.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.12 }}
            className="rounded-xl border border-dashed border-primary/40 bg-background p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-primary">Record {r.id}</span>
              <Globe2 className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="mt-3 font-medium">{r.title}</div>
            <div className="text-sm text-muted-foreground">{r.origin} · {r.years}</div>
            <p className="mt-4 text-sm leading-relaxed text-foreground/70 border-l-2 border-border pl-3">{r.excerpt}</p>
          </motion.div>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted-foreground">Records abroad are one example of outside evidence, not the limit of where it can live.</p>
    </div>
  );
}