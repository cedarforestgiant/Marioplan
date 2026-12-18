import TopBar from "@/components/TopBar";
import MuseVideo from "@/components/assistants/MuseVideo";
import NextAssistants from "@/components/assistants/NextAssistants";
import SiteFooter from "@/components/SiteFooter";

export default function AssistantsLanding({ autoplay, onDone, selected }) {
  return (
    <div className="min-h-screen font-care">
      <TopBar />
      <main className="mx-auto max-w-6xl px-6">
        <section className="grid lg:grid-cols-[1fr_1.15fr] gap-12 items-center pt-14 pb-16 lg:pt-20">
          <div>
            <span className="inline-block text-xs font-medium px-2.5 py-1 rounded-full bg-accent text-accent-foreground">Coming soon</span>
            <h1 className="mt-5 text-[2.2rem] sm:text-[3.1rem] font-normal leading-[1.14] tracking-[-0.015em]">Connect Marioplan to your AI assistant</h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl">
              Marioplan integrates with <span className="whitespace-nowrap">AI assistants,</span>{" "}
              <span className="whitespace-nowrap">such as Muse or Grokbot,</span>{" "}
              <span className="whitespace-nowrap">to track your case and status.</span>
            </p>
            <button type="button" disabled className="mt-8 inline-flex items-center rounded-full bg-muted text-muted-foreground border border-border px-6 h-12 text-[15px] font-medium cursor-not-allowed">
              Coming soon
            </button>
          </div>
          <MuseVideo autoplay={autoplay} onDone={onDone} />
        </section>
        <NextAssistants selected={selected} />
        <SiteFooter />
      </main>
    </div>
  );
}