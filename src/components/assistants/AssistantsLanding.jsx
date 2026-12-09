import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import TopBar from "@/components/TopBar";
import MuseVideo from "@/components/assistants/MuseVideo";
import NextAssistants from "@/components/assistants/NextAssistants";
import { CONNECT_STEPS } from "@/lib/museScript";
import { SAFETY } from "@/lib/caseData";

export default function AssistantsLanding({ autoplay, onDone, selected }) {
  return (
    <div className="min-h-screen">
      <TopBar />
      <main className="mx-auto max-w-6xl px-6">
        <section className="grid lg:grid-cols-[1fr_1.15fr] gap-12 items-center pt-14 pb-16 lg:pt-20">
          <div>
            <span className="inline-block text-xs font-medium px-2.5 py-1 rounded-full bg-accent text-accent-foreground">Coming soon</span>
            <h1 className="mt-5 font-heading text-[2.4rem] sm:text-5xl leading-[1.06] tracking-tight">Ask your own assistant. It calls Marioplan.</h1>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed max-w-xl">
              Families already use personal assistants like Muse. Connect Marioplan once, and your assistant can check a case, add new records and share briefs with the care team, without opening another app.
            </p>
            <Link to="/demo" className="mt-8 group inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 h-12 text-[15px] font-medium hover:bg-primary/90 transition">
              Try Marioplan directly <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Link>
          </div>
          <MuseVideo autoplay={autoplay} onDone={onDone} />
        </section>
        <section className="border-t border-border py-14">
          <h2 className="font-heading text-2xl">How the connection works</h2>
          <ol className="mt-8 grid sm:grid-cols-3 gap-x-10 gap-y-8">
            {CONNECT_STEPS.map((s, i) => (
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
        <NextAssistants selected={selected} />
        <footer className="border-t border-border py-8 text-xs text-muted-foreground leading-relaxed max-w-3xl">{SAFETY}</footer>
      </main>
    </div>
  );
}