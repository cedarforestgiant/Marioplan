import { motion } from "framer-motion";
import { CASE } from "@/lib/caseData";
import { Drop, Lines, Sheet } from "@/components/how/papers/parts";

const POINTS = [
  { t: "Baseline platelets below the plan's threshold", s: 1 },
  { t: "Steroids and IVIG tried first, without lasting response", s: 2 },
  { t: "Why the formulary alternatives aren't appropriate", s: 3 },
];

// A clipboard brief with sourced talking points, a draft letter behind it and a sticky note on top.
export default function BriefCareTeam({ active, still }) {
  const p = { active, still };
  const on = active || still;
  return (
    <>
      <Drop {...p} from={{ y: 20, x: 30, opacity: 0 }}>
        <Sheet className="px-6 pt-6 font-care" style={{ left: 214, top: 40, width: 210, height: 300, transform: "rotate(5deg)" }}>
          <div className="text-[11px] text-muted-foreground">Draft</div>
          <div className="mt-1 text-[13px] font-medium">Letter of medical necessity</div>
          <Lines className="mt-4" widths={[94, 88, 92, 70, 86, 90, 54]} />
          <div className="mt-6 border-t border-foreground/30 pt-1 text-[10px] text-muted-foreground">Prescriber signature</div>
        </Sheet>
      </Drop>

      <Drop {...p} delay={0.08}>
        <div className="absolute rounded-[14px] bg-[#cdb894] shadow-[0_24px_48px_-24px_rgba(15,27,45,0.45)]"
          style={{ left: 20, top: 52, width: 300, height: 410, transform: "rotate(-2deg)" }}>
          <div className="absolute left-1/2 top-[-12px] h-8 w-24 -translate-x-1/2 rounded-md bg-gradient-to-b from-slate-300 to-slate-400 shadow" />
          <Sheet className="px-6 pb-5 pt-7 font-care" style={{ left: 14, top: 18, width: 272, height: 376 }}>
            <div className="text-[11px] text-muted-foreground">Care team brief</div>
            <div className="mt-1 text-[14px] font-medium leading-snug">{CASE.medication.split(" (")[0]}: Medicare appeal</div>
            <ol className="mt-4 space-y-3">
              {POINTS.map(({ t, s }, i) => (
                <li key={t} className="flex gap-2.5 text-[12.5px] leading-snug">
                  <span className="text-primary">{i + 1}.</span>
                  <span>{t}<sup className="ml-0.5 text-[9px] font-medium text-primary">[{s}]</sup></span>
                </li>
              ))}
            </ol>
            <div className="mt-5 space-y-1 border-t border-border pt-2.5 text-[9.5px] leading-snug text-muted-foreground">
              <div><span className="text-primary">[1]</span> Lab report, platelet trend</div>
              <div><span className="text-primary">[2]</span> Specialist progress notes</div>
              <div><span className="text-primary">[3]</span> Specialist treatment summary</div>
            </div>
          </Sheet>
        </div>
      </Drop>

      <motion.div className="absolute grid place-items-center bg-amber-100 p-4 text-center font-hand text-[24px] leading-[1.05] text-amber-950/80 shadow-[0_14px_24px_-12px_rgba(15,27,45,0.4)]"
        style={{ left: 268, top: 300, width: 150, height: 132 }}
        initial={still ? false : { opacity: 0, y: -16, rotate: 2 }}
        animate={on ? { opacity: 1, y: 0, rotate: 6 } : { opacity: 0, y: -16, rotate: 2 }}
        transition={{ duration: 0.5, delay: active ? 0.7 : 0, ease: [0.22, 1, 0.36, 1] }}>
        For your doctor: review, sign, submit
      </motion.div>
    </>
  );
}
