import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Loader2 } from "lucide-react";
import { POINTS, RECORDS, CASE } from "@/lib/caseData";

export default function DiscoveryStep() {
  const [phase, setPhase] = useState("idle");
  const run = () => {
    setPhase("scanning");
    setTimeout(() => setPhase("done"), 1800);
  };

  return (
    <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8">
      <div className="space-y-3">
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Reading against the objection</div>
        <p className="text-sm italic text-foreground/70 border-l-2 border-amber-300 pl-3">“{CASE.insurerQuote}”</p>
        {RECORDS.map((r) => (
          <div key={r.id} className="relative overflow-hidden rounded-lg border border-border bg-background px-4 py-3 text-sm">
            <span className="font-mono text-xs text-primary mr-2">{r.id}</span>{r.title}
            {phase === "scanning" && (
              <motion.div className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-primary/15 to-transparent"
                initial={{ x: "-100%" }} animate={{ x: "300%" }} transition={{ duration: 1.1, repeat: Infinity }} />
            )}
          </div>
        ))}
        {phase === "idle" && (
          <button onClick={run} className="mt-2 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 h-11 text-sm font-medium hover:bg-primary/90 transition">
            <Sparkles className="h-4 w-4" /> Run Marioplan on these records
          </button>
        )}
        {phase === "scanning" && (
          <div className="mt-2 inline-flex items-center gap-2 text-sm text-primary"><Loader2 className="h-4 w-4 animate-spin" /> Reading records…</div>
        )}
      </div>

      <div className="rounded-xl border border-border bg-background p-5 min-h-[320px]">
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Key points relevant to the objection</div>
        {phase !== "done" && <p className="mt-10 text-center text-sm text-muted-foreground">Surfaced evidence will appear here, each point linked to its source.</p>}
        <AnimatePresence>
          {phase === "done" && (
            <ul className="mt-4 space-y-3">
              {POINTS.map((p, i) => (
                <motion.li key={p.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.25 }}
                  className="rounded-lg border border-primary/20 bg-accent/60 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-medium text-sm">{p.label}</span>
                    <span className="font-mono text-[11px] text-primary shrink-0">Source · Record {p.source}</span>
                  </div>
                  <p className="mt-1 text-sm text-foreground/75 leading-relaxed">{p.text}</p>
                </motion.li>
              ))}
            </ul>
          )}
        </AnimatePresence>
        {phase === "done" && <p className="mt-4 text-xs text-muted-foreground">Organized for clinician review. The care team decides what is accurate and appropriate to use.</p>}
      </div>
    </div>
  );
}