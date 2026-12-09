import { motion } from "framer-motion";
import { Link2 } from "lucide-react";
import { CASE } from "@/lib/caseData";

export default function HeroFolder() {
  return (
    <div>
    <div className="relative pt-9 pb-8">
      <motion.div initial={{ opacity: 0, y: 20, rotate: -4 }} animate={{ opacity: 1, y: 0, rotate: -4 }} transition={{ delay: 0.2, duration: 0.7 }}
        className="absolute inset-x-6 top-8 bottom-0 rounded-xl bg-secondary border border-border" />
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7 }}
        className="relative rounded-xl rounded-tl-none bg-card border border-border shadow-[0_30px_60px_-30px_rgba(15,27,45,0.35)] p-7">
        <div className="absolute bottom-full -left-px translate-y-px max-w-[80%] leading-snug rounded-t-lg bg-card border border-b-0 border-border px-4 pt-2 pb-1.5 text-xs font-medium text-muted-foreground">
          Sample case: male, 68 years old diagnosed with MDS
        </div>
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-sm text-muted-foreground">Create a second appeal for Medicare Advantage Prior Authorization of</div>
            <div className="mt-1 font-heading text-2xl tracking-tight">{CASE.medication}</div>
            <div className="text-sm text-muted-foreground">{CASE.tier}</div>
          </div>
          <span className="shrink-0 whitespace-nowrap text-xs font-medium px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">Appeal denied</span>
        </div>
        <div className="mt-5 text-sm text-muted-foreground">Original request submitted with supporting patient records from:</div>
        <div className="mt-2 flex items-center gap-1.5 text-sm">
          <Link2 className="h-3.5 w-3.5 text-muted-foreground" />MyChart UCSF, MyChart John Muir
        </div>
        <div className="mt-5 text-sm text-muted-foreground">Reason for denial of first appeal:</div>
        <div className="mt-2 border-l-2 border-amber-300 pl-4 text-sm leading-relaxed italic font-semibold">
          “{CASE.insurerQuote}”
        </div>
      </motion.div>
    </div>
    </div>
  );
}