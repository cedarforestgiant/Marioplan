import { pageHead } from "@/lib/site";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import TopBar from "@/components/TopBar";
import HeroFolder from "@/components/HeroFolder";
import HeroImage from "@/components/HeroImage";
import RotatingBlank from "@/components/RotatingBlank";
import WaitlistForm from "@/components/WaitlistForm";
import AssistantMenu from "@/components/AssistantMenu";
import HowItWorks from "@/components/how/HowItWorks";
import SiteFooter from "@/components/SiteFooter";
import MyStory from "@/components/MyStory";
import { WAITLIST_ENABLED } from "@/lib/waitlist";

export const Route = createFileRoute("/")({
  head: () => pageHead({
    title: "Marioplan: Medicare care companion for accessing high cost medications",
    description: "A denial isn’t the last word. Marioplan helps Medicare families obtain missing clinical records and expert second opinions, and pursue their critical drug benefits.",
    path: "/",
  }),
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen font-care">
      <TopBar />
      <section className="relative overflow-hidden">
        <div className="relative mx-auto max-w-6xl px-6 pt-[84vw] pb-16 md:pt-28 md:pb-32 lg:pt-36 lg:pb-40">
          <HeroImage />
          <motion.div className="relative max-w-xl" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-[2.2rem] sm:text-[3.1rem] font-normal leading-[1.14] tracking-[-0.015em]">
              A denial isn’t <br />
              <span className="whitespace-nowrap">the last word</span>
            </h1>
            <p className="mt-6 text-base min-[360px]:text-lg text-muted-foreground leading-relaxed max-w-xl [text-wrap:balance]">
              Marioplan helps Medicare families<br />
              <span className="whitespace-nowrap">obtain <RotatingBlank /></span><br />
              and pursue their critical drug benefits.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/demo"
                className="group inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 h-12 text-[15px] font-medium hover:bg-primary/90 transition">
                Try the demo <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </Link>
              {WAITLIST_ENABLED && (
                <a href="#waitlist"
                  className="inline-flex items-center rounded-full border border-border bg-background/80 px-6 h-12 text-[15px] font-medium hover:bg-secondary transition">
                  Get early access
                </a>
              )}
            </div>
            <div className="mt-3">
              <AssistantMenu />
            </div>
          </motion.div>
        </div>
      </section>
      <main className="mx-auto max-w-6xl px-6">
        <section className="border-t border-border py-14">
          <h2 className="text-2xl font-normal tracking-[-0.01em]">Example cases</h2>
          <div className="mt-8 max-w-2xl">
            <HeroFolder />
          </div>
        </section>

        <HowItWorks />

        <MyStory />

        {WAITLIST_ENABLED && (
          <section id="waitlist" className="border-t border-border py-14 scroll-mt-20">
            <h2 className="text-2xl font-normal tracking-[-0.01em]">Get early access</h2>
            <p className="mt-2 text-muted-foreground leading-relaxed">
              Marioplan is in early development. Join the waitlist and we'll reach out once early access is available.
            </p>
            <div className="mt-6 max-w-2xl">
              <WaitlistForm />
            </div>
            <p className="-mt-1 max-w-lg px-4 text-xs text-muted-foreground leading-relaxed">
              We'll only use your email to contact you about early access.{" "}
              <Link to="/privacy" className="underline underline-offset-2 hover:text-foreground transition">Privacy policy</Link>
            </p>
          </section>
        )}

        <SiteFooter />
      </main>
    </div>
  );
}