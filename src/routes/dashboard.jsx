import { pageHead } from "@/lib/site";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, MessageSquare } from "lucide-react";
import TopBar from "@/components/TopBar";
import CaseFilePanel from "@/components/demo/CaseFilePanel";
import { FINAL_STATE } from "@/lib/demoScript";

export const Route = createFileRoute("/dashboard")({
  head: () => pageHead({
    title: "Cases | Marioplan",
    description: "The sample Promacta appeal from the Marioplan demo, from denial to approval.",
    path: "/dashboard/",
  }),
  component: Dashboard,
});

const TIMELINE = [
  { t: "Level 1 appeal denied on Nov 18, 2026", d: "Pacific Crest Health Plan: preference over Alvaiz / Doptelet not shown" },
  { t: "Criteria checked", d: "2 of 5 met from UCSF and John Muir MyChart records" },
  { t: "Clínica Santa María reports added", d: "3 reports from Dr. Vidal matched the 3 open criteria" },
  { t: "Brief sent to Dr. Ruiz and Priya Nair, PharmD", d: "They wrote the Level 2 appeal letters" },
  { t: "Level 2 appeal approved", d: "Coverage granted for Promacta" },
];

function Dashboard() {
  return (
    <div className="min-h-screen">
      <TopBar />
      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
        <h1 className="font-heading text-3xl tracking-tight">Your cases</h1>
        <p className="mt-1 text-sm text-muted-foreground">Sample case with simulated data</p>
        <div className="mt-6 grid md:grid-cols-[1fr_260px] lg:grid-cols-[1fr_300px] gap-5">
          <section className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-medium">Dad's Promacta appeal</div>
                <div className="text-xs text-muted-foreground mt-0.5">Prior authorization appeal, 5 of 5 criteria documented</div>
              </div>
              <Link to="/demo" className="inline-flex items-center gap-1.5 text-xs rounded-full border border-border px-3 py-1.5 hover:bg-secondary shrink-0">
                <MessageSquare className="h-3.5 w-3.5" /> Open conversation
              </Link>
            </div>
            <ol className="mt-6 space-y-4">
              {TIMELINE.map((s) => (
                <li key={s.t} className="flex gap-3">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <div>
                    <div className="text-sm font-medium">{s.t}</div>
                    <div className="text-xs text-muted-foreground">{s.d}</div>
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <CaseFilePanel state={FINAL_STATE} />
        </div>
      </main>
    </div>
  );
}