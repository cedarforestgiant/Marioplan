import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import TopBar from "@/components/TopBar";
import HeroFolder from "@/components/HeroFolder";
import { SAFETY } from "@/lib/caseData";

const HOW = [
  { t: "Read the denial", d: "Marioplan pinpoints the issues flagged by the insurer and traces the underlying issues in the case." },
  { t: "Find potential answers", d: "Marioplan finds the established framework to resolve the flagged items and underlying issues." },
  { t: "Work through the patient's preferred approach", d: "Marioplan works with patients and caregivers to fill in the gaps: find missing data from their overseas health records, connect with specialized care providers, and understand the exceptional aspects of the patient's case to justify access to their best solutions." },
  { t: "Brief the care team", d: "Doctors and pharmacists get a cited brief with clear, suggested next steps to use in their own letters and requests. Final decisions stay with them." },
];

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Marioplan — AI care companion for Tier 4 & 5 medications" }] }),
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen">
      <TopBar />
      <main className="mx-auto max-w-6xl px-6">
        <section className="grid lg:grid-cols-[1.1fr_1fr] gap-14 items-center pt-16 pb-20 lg:pt-24">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="font-heading text-[2.6rem] sm:text-6xl leading-[1.04] tracking-tight">
              AI care companion for accessing Tier 4 and Tier 5 medications
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl">
              When a high-cost medication is denied, we help families find the missing clinical records and expertise that
              could strengthen a coverage request and unlock critical drug benefits.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/demo"
                className="group inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 h-12 text-[15px] font-medium hover:bg-primary/90 transition">
                Try the live demo <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.div>
          <HeroFolder />
        </section>

        <section className="border-t border-border py-14">
          <h2 className="font-heading text-3xl tracking-tight mb-8">How it works</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-8">
            {HOW.map((s, i) => (
              <li key={s.t} className="flex gap-4">
                <span className="font-heading text-xl leading-none text-primary">{i + 1}</span>
                <div>
                  <div className="font-medium">{s.t}</div>
                  <div className="text-sm text-muted-foreground mt-1 leading-relaxed">{s.d}</div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <footer className="border-t border-border py-8 text-xs text-muted-foreground leading-relaxed flex flex-col sm:flex-row sm:justify-between gap-4">
          <p className="max-w-3xl">{SAFETY}</p>
        </footer>
      </main>
    </div>
  );
}