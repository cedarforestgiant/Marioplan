import { motion } from "framer-motion";
import { Stethoscope, Pill } from "lucide-react";

const LETTERS = [
  {
    icon: Stethoscope, who: "U.S. treating physician", kind: "Letter of medical necessity",
    body: ["I am writing to support continued coverage of eltrombopag for my patient.", "Records from his prior treating physician document that first-line therapy was already trialed with an inadequate response, and that an alternative was discontinued due to intolerance."],
    hl: 1,
  },
  {
    icon: Pill, who: "Clinical pharmacist", kind: "Appeal letter",
    body: ["This appeal responds directly to the stated reason for denial.", "The patient's prior physician selected eltrombopag as the preferred agent after alternatives failed, and longitudinal labs show a sustained, stable response on this therapy."],
    hl: 1,
  },
];

export default function HandoffStep() {
  return (
    <div>
      <p className="text-lg leading-relaxed text-foreground/80 max-w-3xl">
        His U.S. doctor and pharmacist reviewed the surfaced points and wrote them into their own appeal letters. The clinicians decided what to include.
      </p>
      <div className="mt-8 grid md:grid-cols-2 gap-5">
        {LETTERS.map((l, i) => (
          <motion.div key={l.who} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.15 }}
            className="rounded-xl border border-border bg-background p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="h-9 w-9 rounded-full bg-secondary grid place-items-center"><l.icon className="h-4 w-4" /></span>
              <div>
                <div className="font-medium text-sm">{l.who}</div>
                <div className="text-xs text-muted-foreground">{l.kind}</div>
              </div>
            </div>
            <div className="mt-5 space-y-3 font-heading text-[17px] leading-relaxed">
              {l.body.map((p, j) => (
                <p key={j} className={j === l.hl ? "bg-accent/70 border-l-2 border-primary pl-3 -ml-3 py-1" : "text-foreground/70"}>{p}</p>
              ))}
            </div>
            <div className="mt-4 font-mono text-[11px] text-primary">Highlighted: evidence surfaced by Marioplan, reviewed by the clinician</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}