import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Link2 } from "lucide-react";
import { CASE } from "@/lib/caseData";
import { WAITLIST_ENABLED } from "@/lib/waitlist";

const ctaClass =
  "group inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-accent text-accent-foreground px-4 h-9 text-sm font-medium hover:bg-primary hover:text-primary-foreground hover:border-primary transition";

export const EXAMPLE_CASES = [
  {
    tab: "Medication appeal",
    context: "Case: age 68 male with MDS prepares a second appeal for Medicare Advantage Prior Authorization of",
    title: CASE.medication,
    subtitle: CASE.tier,
    badge: "1st Appeal Denied",
    recordsLabel: "Original request submitted with supporting patient records from:",
    records: "MyChart UCSF, MyChart John Muir",
    quoteLabel: "Reason for denial of first appeal:",
    quote: CASE.insurerQuote,
    cta: { label: "See the demo", to: "/demo" },
  },
  {
    tab: "Capping medical costs",
    context: "Case: age 68 male with MDS missed his Medigap window and needs a Medicare Advantage plan that covers",
    title: "UCSF and Promacta",
    subtitle: "His preferred hospital and Tier 5 specialty medication",
    badge: "Medigap window missed",
    recordsLabel: "Plan coverage checked against patient records from:",
    records: "MyChart UCSF, MyChart John Muir",
    quoteLabel: "Patient's reason for concern:",
    quote:
      "Medicare B's 20% copays are financially ruinous and Medicare Advantage HMOs will kill me by limiting my treatment options.",
    cta: WAITLIST_ENABLED ? { label: "Get early access", href: "#waitlist" } : null,
  },
];

export default function HeroFolder({ item = EXAMPLE_CASES[0], delay = 0 }) {
  return (
    <div className="relative pt-9 pb-8 h-full">
      <motion.div initial={{ opacity: 0, y: 20, rotate: -4 }} animate={{ opacity: 1, y: 0, rotate: -4 }} transition={{ delay: 0.2 + delay, duration: 0.7 }}
        className="absolute inset-x-6 top-8 bottom-0 rounded-xl bg-secondary border border-border" />
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 + delay, duration: 0.7 }}
        className="relative h-full flex flex-col rounded-xl rounded-tl-none bg-card border border-border shadow-[0_30px_60px_-30px_rgba(15,27,45,0.35)] p-7">
        <div className="absolute bottom-full -left-px translate-y-px max-w-[80%] leading-snug rounded-t-lg bg-card border border-b-0 border-border px-4 pt-2 pb-1.5 text-xs font-medium text-muted-foreground">
          {item.tab}
        </div>
        <div className="flex flex-col-reverse items-start gap-3 sm:flex-row sm:justify-between sm:gap-4">
          <div>
            <div className="text-sm text-muted-foreground">{item.context}</div>
            <div className="mt-1 text-[1.4rem] font-normal tracking-[-0.01em]">{item.title}</div>
            <div className="text-sm text-muted-foreground">{item.subtitle}</div>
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
        {item.cta && (
          <div className="mt-auto pt-6 flex justify-end">
            {item.cta.to ? (
              <Link to={item.cta.to} className={ctaClass}>
                {item.cta.label} <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </Link>
            ) : (
              <a href={item.cta.href} className={ctaClass}>
                {item.cta.label} <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </a>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}
