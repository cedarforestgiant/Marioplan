import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import TopBar from "@/components/TopBar";
import StepRail from "@/components/StepRail";
import DenialStep from "@/components/steps/DenialStep";
import GapStep from "@/components/steps/GapStep";
import SourceStep from "@/components/steps/SourceStep";
import DiscoveryStep from "@/components/steps/DiscoveryStep";
import HandoffStep from "@/components/steps/HandoffStep";
import OutcomeStep from "@/components/steps/OutcomeStep";
import { STEPS, SAFETY } from "@/lib/caseData";

const VIEWS = { denial: DenialStep, gap: GapStep, source: SourceStep, discovery: DiscoveryStep, handoff: HandoffStep, outcome: OutcomeStep };

export const Route = createFileRoute("/case/$step")({
  beforeLoad: ({ params }) => {
    if (!STEPS.some((s) => String(s.n) === params.step)) throw notFound();
  },
  head: ({ params }) => {
    const s = STEPS.find((x) => String(x.n) === params.step);
    return { meta: [{ title: `${s ? s.tab : "Case"} · Marioplan case demo` }] };
  },
  component: CaseStep,
});

function CaseStep() {
  const { step } = Route.useParams();
  const n = Number(step);
  const s = STEPS[n - 1];
  const View = VIEWS[s.key];

  return (
    <div className="min-h-screen">
      <TopBar />
      <main className="mx-auto max-w-6xl px-6 pt-10 pb-16">
        <StepRail current={n} />
        <section className="rounded-b-2xl rounded-tr-2xl border border-border bg-card p-6 sm:p-10 shadow-[0_30px_60px_-40px_rgba(15,27,45,0.3)]">
          <motion.div key={n} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">Step 0{n} of 06 · {s.tab}</div>
            <h1 className="mt-3 mb-8 font-heading text-3xl sm:text-5xl tracking-tight leading-tight">{s.title}</h1>
            <View />
          </motion.div>
          <div className="mt-12 pt-6 border-t border-border flex items-center justify-between">
            {n > 1 ? (
              <Link to="/case/$step" params={{ step: String(n - 1) }} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
                <ArrowLeft className="h-4 w-4" /> Back
              </Link>
            ) : <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">← Overview</Link>}
            {n < STEPS.length ? (
              <Link to="/case/$step" params={{ step: String(n + 1) }} className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 h-11 text-sm font-medium hover:bg-primary/90 transition">
                Next: {STEPS[n].tab} <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <Link to="/" className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 h-11 text-sm font-medium hover:bg-primary/90 transition">
                Back to overview
              </Link>
            )}
          </div>
        </section>
        <p className="mt-6 text-xs text-muted-foreground max-w-3xl leading-relaxed">{SAFETY}</p>
      </main>
    </div>
  );
}