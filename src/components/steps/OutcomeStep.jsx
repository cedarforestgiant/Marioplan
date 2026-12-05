import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const PROVES = [
  "Relevant evidence can exist outside the materials first used in a coverage request.",
  "AI can find and organize it so clinicians can put it to use.",
];
const NOT = [
  "That every denial is caused by missing records.",
  "That approval is guaranteed. Insurers make the coverage decision.",
];

export default function OutcomeStep() {
  return (
    <div>
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
        className="rounded-2xl border border-primary/25 bg-accent p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center gap-6">
        <CheckCircle2 className="h-12 w-12 text-primary shrink-0" />
        <div>
          <div className="font-heading text-3xl sm:text-4xl tracking-tight">Appeal approved.</div>
          <p className="mt-2 text-accent-foreground/80 leading-relaxed max-w-2xl">
            The care team made the case. Marioplan helped them find evidence that was already there.
          </p>
        </div>
      </motion.div>
      <div className="mt-8 grid md:grid-cols-2 gap-5">
        <List title="What this case proves" items={PROVES} />
        <List title="What it doesn't claim" items={NOT} muted />
      </div>
      <p className="mt-8 text-lg text-foreground/80 max-w-3xl leading-relaxed">
        <span className="font-medium text-foreground">The opportunity:</span> families facing high-cost medication denials across the U.S., with
        the evidence and expertise that could strengthen their requests located wherever it lives.
      </p>
    </div>
  );
}

function List({ title, items, muted }) {
  return (
    <div className="rounded-xl border border-border bg-background p-6">
      <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{title}</div>
      <ul className="mt-3 space-y-2">
        {items.map((t) => (
          <li key={t} className={muted ? "text-sm text-muted-foreground" : "text-sm"}>· {t}</li>
        ))}
      </ul>
    </div>
  );
}