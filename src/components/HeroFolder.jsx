import { useEffect, useState } from "react";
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

function CaseCard({ item, front }) {
  return (
    <div
      className={`h-full flex flex-col rounded-xl border border-border p-7 transition-[background-color,box-shadow] duration-[350ms] ${
        front
          ? "rounded-tl-none bg-card shadow-[0_30px_60px_-30px_rgba(15,27,45,0.35)]"
          : "rounded-tr-none bg-secondary shadow-[0_18px_40px_-24px_rgba(15,27,45,0.35)]"
      }`}
    >
      <div className={`flex h-full flex-col transition-opacity duration-[350ms] ${front ? "" : "opacity-60"}`}>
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
    </div>
  );
}

// Where a folder that isn't being read lies: pushed off to the right and turned,
// as if tossed onto the desk. Wide screens have empty space to the right of the
// column, so the folder sprawls into it; narrow screens get a smaller nudge.
const STREWN = {
  lg: { x: 190, y: 26, rotate: -6 },
  sm: { x: 8, y: -6, rotate: -3 },
  base: { x: 6, y: -8, rotate: -3.5 },
};

function useStrewnPose() {
  const [pose, setPose] = useState(STREWN.lg);
  useEffect(() => {
    const lg = window.matchMedia("(min-width: 1024px)");
    const sm = window.matchMedia("(min-width: 640px)");
    const update = () => setPose(lg.matches ? STREWN.lg : sm.matches ? STREWN.sm : STREWN.base);
    update();
    lg.addEventListener("change", update);
    sm.addEventListener("change", update);
    return () => {
      lg.removeEventListener("change", update);
      sm.removeEventListener("change", update);
    };
  }, []);
  return pose;
}

// Case folders on a desk: the one being read lies square on top; the others lie
// strewn underneath it, turned and pushed aside so their tab and a good part of
// the folder show. Clicking a strewn folder (its tab or any visible edge) picks
// it up and puts it on top of the pile.
export default function HeroFolder({ cases = EXAMPLE_CASES }) {
  const [active, setActive] = useState(0);
  const strewn = useStrewnPose();
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}
      className="relative pb-16 lg:pb-20">
      <div role="tablist" aria-label="Example cases" className="relative grid">
        {cases.map((item, i) => {
          const isActive = i === active;
          // Strewn folders stack a little further out and more turned the deeper they lie.
          const depth = (i - active + cases.length) % cases.length;
          const spread = 1 + (depth - 1) * 0.4;
          const pose = isActive
            ? { x: 0, y: 0, rotate: 0 }
            : { x: strewn.x * spread, y: strewn.y * spread, rotate: strewn.rotate * spread };
          return (
            <motion.div key={item.tab}
              initial={false}
              animate={pose}
              whileHover={isActive ? undefined : { rotate: pose.rotate * 0.6, x: pose.x * 0.9 }}
              transition={{ type: "spring", stiffness: 170, damping: 22 }}
              style={{ gridArea: "1 / 1", zIndex: isActive ? 20 : 10 - depth }}
              onClick={isActive ? undefined : () => setActive(i)}
              className={`pointer-events-none flex flex-col ${isActive ? "" : "cursor-pointer"}`}>
              {/* The tab rides with its folder: at the left when the folder is on top,
                  at the right while it lies strewn, where it clears the folder on top. */}
              <div className={`pointer-events-none flex ${isActive ? "justify-start" : "justify-end"}`}>
                <motion.button layout="position" type="button" role="tab" aria-selected={isActive}
                  aria-controls={`case-panel-${i}`}
                  onClick={(e) => { e.stopPropagation(); setActive(i); }}
                  transition={{ type: "spring", stiffness: 170, damping: 22 }}
                  className={`pointer-events-auto relative -mb-px leading-snug rounded-t-lg border border-b-0 border-border px-4 pt-2 pb-1.5 text-xs font-medium transition-colors duration-[350ms] ${
                    isActive
                      ? "bg-card text-muted-foreground cursor-default"
                      : "bg-secondary text-foreground/80 hover:text-foreground cursor-pointer"
                  }`}>
                  {item.tab}
                </motion.button>
              </div>
              <div id={`case-panel-${i}`} role="tabpanel" aria-hidden={!isActive} inert={!isActive} className="pointer-events-auto flex-1">
                <CaseCard item={item} front={isActive} />
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
