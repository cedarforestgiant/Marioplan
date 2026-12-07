import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Link2 } from "lucide-react";
import { CASE } from "@/lib/caseData";

export default function HeroFolder() {
  return (
    <div className="relative pb-8">
      <motion.div initial={{ opacity: 0, y: 20, rotate: -4 }} animate={{ opacity: 1, y: 0, rotate: -4 }} transition={{ delay: 0.2, duration: 0.7 }}
        className="absolute inset-x-6 top-8 bottom-0 rounded-xl bg-secondary border border-border" />
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7 }}
        className="relative rounded-xl bg-card border border-border shadow-[0_30px_60px_-30px_rgba(15,27,45,0.35)] p-7">
        <div className="flex items-start justify-between gap-3">
          <span className="text-sm font-medium text-muted-foreground">Sample case: male, 68 years old diagnosed with MDS</span>
          <span className="shrink-0 whitespace-nowrap text-xs font-medium px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">Appeal denied</span>
        </div>
        <div className="mt-6 text-sm text-muted-foreground">Medicare Advantage Prior Authorization request for</div>
        <div className="mt-1 font-heading text-3xl tracking-tight">{CASE.medication}</div>
        <div className="mt-1 text-sm text-muted-foreground">{CASE.tier}</div>
        <div className="mt-6 text-xs text-muted-foreground">Original request submitted with:</div>
        <div className="mt-2 flex flex-wrap gap-2">
          {["MyChart UCSF", "MyChart John Muir"].map((r) => (
            <span key={r} className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full bg-secondary border border-border text-foreground/80">
              <Link2 className="h-3 w-3 text-muted-foreground" />{r}
            </span>
          ))}
        </div>
        <div className="mt-6 text-xs text-muted-foreground">Reason for denial:</div>
        <div className="mt-2 border-l-2 border-amber-300 pl-4 text-[15px] leading-relaxed text-foreground/80 italic font-semibold">
          “{CASE.insurerQuote}”
        </div>
        <Link to="/demo"
          className="group mt-6 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 h-10 text-sm font-medium hover:bg-primary/90 transition">
          Try the demo <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
        </Link>
      </motion.div>
    </div>
  );
}