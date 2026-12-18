import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValueEvent, useScroll } from "framer-motion";
import { cn } from "@/lib/utils";
import Desk from "@/components/how/Desk";
import EvaluateProblem from "@/components/how/papers/EvaluateProblem";
import GatherRecords from "@/components/how/papers/GatherRecords";
import MapPaths from "@/components/how/papers/MapPaths";
import BriefCareTeam from "@/components/how/papers/BriefCareTeam";

const STEPS = [
  {
    t: "Evaluate the problem",
    d: "A denial letter, a claim rejected at the pharmacy, a drug dropped from the plan's list: Marioplan works out what's blocking access, what the plan wants to see, and what's due when.",
    Scene: EvaluateProblem,
  },
  {
    t: "Gather the records",
    d: "Marioplan helps you collect the records that make the case. Get second opinions, see if better insurance plans are available, or find the missing evidence that supports your case, such as your outside lab results or overseas medical records.",
    Scene: GatherRecords,
  },
  {
    t: "Map the paths to coverage",
    d: "Marioplan lays out the routes open to you, from an appeal or a formulary exception to a plan that covers your drug, with what each one needs. You choose the path.",
    Scene: MapPaths,
  },
  {
    t: "Brief your care team",
    d: "Marioplan turns your chosen path into clear, sourced talking points and a draft letter your doctor and pharmacist can review, sign and submit.",
    Scene: BriefCareTeam,
  },
];

const LAST = STEPS.length - 1;
const TOPBAR_PX = 64; // TopBar is sticky, h-16
const DWELL_SVH = 75; // scroll distance spent on each step change

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

function Heading({ className }) {
  return (
    <div className={className}>
      <h2 id="how-title" className="text-2xl font-normal tracking-[-0.01em]">How it works</h2>
    </div>
  );
}

// Pinned for everyone. With Reduce Motion on, steps swap with a short fade and the papers appear
// already settled (no sliding, drawing or highlighter sweep).
export default function HowItWorks() {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const [step, setStep] = useState(0);
  const inView = useInView(stageRef, { amount: 0.6 });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: [`start ${TOPBAR_PX}px`, "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setStep(Math.min(LAST, Math.max(0, Math.round(p * LAST))));
  });

  const goTo = (i) => {
    const el = sectionRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - TOPBAR_PX;
    const distance = el.offsetHeight - window.innerHeight + TOPBAR_PX;
    window.scrollTo({ top: top + (i / LAST) * distance, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <section ref={sectionRef} aria-labelledby="how-title" className="relative border-t border-border"
      style={{ height: `calc(100svh - ${TOPBAR_PX}px + ${LAST * DWELL_SVH}svh)` }}>
      <div ref={stageRef}
        className="sticky flex flex-col gap-5 py-6 md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:items-center md:gap-12 md:py-10"
        style={{ top: TOPBAR_PX, height: `calc(100svh - ${TOPBAR_PX}px)` }}>

        <div className="order-2 min-h-0 md:order-1">
          <Heading />
          <div className="mt-3 flex gap-1.5 md:hidden" aria-hidden="true">
            {STEPS.map((s, i) => (
              <span key={s.t} className={cn("h-1 w-7 rounded-full transition-colors", i <= step ? "bg-primary" : "bg-border")} />
            ))}
          </div>
          <ol className="mt-3 md:mt-8 md:space-y-1">
            {STEPS.map((s, i) => {
              const on = i === step;
              return (
                <li key={s.t} aria-current={on ? "step" : undefined} className={cn(!on && "max-md:sr-only")}>
                  <button type="button" onClick={() => goTo(i)} className="group flex w-full items-baseline gap-4 py-1.5 text-left md:py-2">
                    <span className={cn("w-4 shrink-0 text-lg leading-none tabular-nums transition-colors", on ? "text-primary" : "text-muted-foreground/60")}>{i + 1}</span>
                    <span className={cn("text-lg md:text-xl transition-colors", on ? "text-foreground" : "text-muted-foreground group-hover:text-foreground")}>{s.t}</span>
                  </button>
                  <div className={cn("grid pl-8 transition-[grid-template-rows,opacity] duration-500 ease-out motion-reduce:duration-200", on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                    <p className="overflow-hidden text-[15px] leading-relaxed text-muted-foreground md:text-base">{s.d}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="order-1 h-[46%] shrink-0 md:order-2 md:h-full" aria-hidden="true">
          <Desk>
            {STEPS.map(({ t, Scene }, i) => (
              <motion.div key={t} className="absolute inset-0" initial={false}
                animate={i === step ? { opacity: 1, y: 0, scale: 1 }
                  : reduced ? { opacity: 0, y: 0, scale: 1 }
                  : i < step ? { opacity: 0, y: -40, scale: 0.96 } : { opacity: 0, y: 60, scale: 1 }}
                transition={reduced ? { duration: 0.2 } : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                style={{ pointerEvents: i === step ? "auto" : "none" }}>
                <Scene active={inView && i === step} still={reduced} />
              </motion.div>
            ))}
          </Desk>
        </div>
      </div>
    </section>
  );
}
