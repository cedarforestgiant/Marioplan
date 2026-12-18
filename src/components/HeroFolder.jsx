import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Link2 } from "lucide-react";
import { CASE } from "@/lib/caseData";

const ctaClass =
  "group inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-accent text-accent-foreground px-4 h-9 text-sm font-medium hover:bg-primary hover:text-primary-foreground hover:border-primary transition";

export const EXAMPLE_CASES = [
  {
    tab: "Medication appeal",
    context: "Case: age 68 male with MDS needs a second appeal for a formulary exception under his Medicare Advantage plan for",
    title: CASE.medication,
    subtitle: CASE.tier,
    badge: "1st Appeal Denied",
    recordsLabel: "Original request submitted with supporting patient records from:",
    records: "MyChart UCSF, MyChart John Muir",
    quoteLabel: "Insurer's reason for denial of first appeal:",
    quote: CASE.insurerQuote,
  },
  {
    tab: "Change insurance plans",
    context: "Case: age 68 male with MDS missed his Medigap signup window and needs",
    title: "Comprehensive insurance coverage for his high risk condition",
    subtitle: "Requires access to specialized clinic and medications",
    badge: "Medigap window missed",
    recordsLabel: "Plan coverage checked against patient records from:",
    records: "MyChart UCSF",
    quoteLabel: "Patient's reason for concern:",
    quote:
      "We can't afford Medicare B's 20% copays and changing to a Medicare Advantage HMO will kill me by limiting my treatment options.",
  },
];

function CaseCard({ item, front, first }) {
  return (
    <div
      className={`h-full flex flex-col rounded-xl ${first ? "rounded-tl-none" : ""} border border-border p-7 ${
        front ? "bg-card shadow-[0_30px_60px_-30px_rgba(15,27,45,0.35)]" : "bg-secondary"
      }`}
    >
      <div className="flex flex-col-reverse items-start gap-3 sm:flex-row sm:justify-between sm:gap-4">
        <div>
          <div className="text-sm text-muted-foreground">{item.context}</div>
          <div className="mt-1 text-[1.4rem] font-normal tracking-[-0.01em]">{item.title}</div>
          <div className="text-sm italic text-muted-foreground">{item.subtitle}</div>
        </div>
        <span className="shrink-0 whitespace-nowrap text-xs font-medium px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">{item.badge}</span>
      </div>
      <div className="mt-5 text-sm text-muted-foreground">{item.recordsLabel}</div>
      <div className="mt-2 flex items-center gap-1.5 text-sm">
        <Link2 className="h-3.5 w-3.5 text-muted-foreground" />{item.records}
      </div>
      <div className="mt-5 text-sm text-muted-foreground">{item.quoteLabel}</div>
      <div className="mt-2 border-l-2 border-amber-300 pl-4 text-sm leading-relaxed italic font-semibold">
        “{item.quote}”
      </div>
      <div className="mt-auto pt-6 flex justify-end">
        <Link to="/demo" className={ctaClass}>
          See the demo <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
}

// A stack of case folders: the front one is readable, the others sit behind it
// with only their tabs showing. Clicking a tab (or a peeking edge) brings that
// folder to the front.
export default function HeroFolder({ cases = EXAMPLE_CASES }) {
  const [active, setActive] = useState(0);
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}
      className="relative pb-10">
      <div className="absolute inset-x-6 top-12 bottom-2 rounded-xl bg-secondary border border-border -rotate-[4deg]" />
      <div role="tablist" aria-label="Example cases" className="relative flex items-end gap-1 max-w-full">
        {cases.map((item, i) => {
          const isActive = i === active;
          // A folder behind the front one sits 10px down and right; its tab shifts right and
          // reaches 10px down behind the front folder, so it stays joined to its own folder.
          return (
            <button key={item.tab} type="button" role="tab" aria-selected={isActive}
              onClick={() => setActive(i)}
              className={`relative leading-snug rounded-t-lg border border-b-0 border-border px-4 pt-2 text-xs font-medium transition-[color,transform] duration-[350ms] ease-out ${
                isActive
                  ? "z-20 -mb-px pb-1.5 bg-card text-muted-foreground cursor-default"
                  : "z-0 -mb-[11px] pb-3 translate-x-[10px] bg-secondary text-muted-foreground/80 hover:text-foreground cursor-pointer"
              }`}>
              {item.tab}
            </button>
          );
        })}
      </div>
      <div className="relative grid">
        {cases.map((item, i) => {
          const isActive = i === active;
          return (
            <motion.div key={item.tab} role="tabpanel" aria-hidden={!isActive} inert={!isActive}
              onClick={isActive ? undefined : () => setActive(i)}
              initial={false}
              animate={{ x: isActive ? 0 : 10, y: isActive ? 0 : 10 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              style={{ gridArea: "1 / 1", zIndex: isActive ? 10 : 0 }}
              className={isActive ? "" : "cursor-pointer"}>
              <CaseCard item={item} front={isActive} first={i === 0 && isActive} />
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
