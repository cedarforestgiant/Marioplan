import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import TopBar from "@/components/TopBar";
import HeroFolder from "@/components/HeroFolder";
import { STEPS, SAFETY } from "@/lib/caseData";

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
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">Case file · Walkthrough</span>
            <h1 className="mt-5 font-heading text-[2.6rem] sm:text-6xl leading-[1.04] tracking-tight">
              AI care companion for accessing Tier 4 and Tier 5 medications
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl">
              When a high-cost medication is denied, we help families find the missing clinical evidence and expertise that
              could strengthen a coverage request — wherever that information lives.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/case/$step" params={{ step: "1" }}
                className="group inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 h-12 text-[15px] font-medium hover:bg-primary/90 transition">
                Open the case file <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </Link>
              <span className="text-sm text-muted-foreground">A real appeal, in six steps · ~2 min</span>
            </div>
          </motion.div>
          <HeroFolder />
        </section>

        <section className="border-t border-border py-14">
          <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
            {STEPS.map((s) => (
              <li key={s.n} className="flex gap-4">
                <span className="font-mono text-sm text-primary pt-0.5">0{s.n}</span>
                <div>
                  <div className="font-medium">{s.tab}</div>
                  <div className="text-sm text-muted-foreground mt-1 leading-relaxed">{s.title}</div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <footer className="border-t border-border py-8 text-xs text-muted-foreground leading-relaxed max-w-3xl">{SAFETY}</footer>
      </main>
    </div>
  );
}