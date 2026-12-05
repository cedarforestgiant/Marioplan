import { motion } from "framer-motion";
import { CASE } from "@/lib/caseData";

export default function HeroFolder() {
  return (
    <div className="relative h-[340px] sm:h-[380px]">
      <motion.div initial={{ opacity: 0, y: 20, rotate: -4 }} animate={{ opacity: 1, y: 0, rotate: -4 }} transition={{ delay: 0.2, duration: 0.7 }}
        className="absolute inset-x-6 top-8 h-72 rounded-xl bg-secondary border border-border" />
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7 }}
        className="absolute inset-x-0 top-0 rounded-xl bg-card border border-border shadow-[0_30px_60px_-30px_rgba(15,27,45,0.35)] p-7">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Coverage request</span>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] px-2 py-1 rounded bg-amber-50 text-amber-800 border border-amber-200">Denied · 1st appeal</span>
        </div>
        <div className="mt-6 font-heading text-3xl tracking-tight">{CASE.medication}</div>
        <div className="mt-1 text-sm text-muted-foreground">{CASE.tier}</div>
        <div className="mt-6 border-l-2 border-amber-300 pl-4 text-[15px] leading-relaxed text-foreground/80 italic">
          “{CASE.insurerQuote}”
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {["Dr. Molina notes", "Treatment summary", "Platelet trends"].map((r) => (
            <span key={r} className="font-mono text-[11px] px-2 py-1 rounded border border-dashed border-primary/40 text-primary">{r} · unused</span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}