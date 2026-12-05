import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import TopBar from "@/components/TopBar";
import Thread from "@/components/demo/Thread";
import Composer from "@/components/demo/Composer";
import CaseFilePanel from "@/components/demo/CaseFilePanel";
import { TURNS } from "@/lib/demoScript";

export const Route = createFileRoute("/demo")({
  head: () => ({ meta: [{ title: "Live demo · Marioplan" }] }),
  component: Demo,
});

const STEP_MS = 900;

function Demo() {
  const [step, setStep] = useState(0);
  const [pending, setPending] = useState(null);
  const timers = useRef([]);
  const threadRef = useRef(null);

  useEffect(() => {
    const el = threadRef.current;
    requestAnimationFrame(() => el?.scrollTo({ top: el.scrollHeight, behavior: "smooth" }));
  }, [step, pending]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const send = () => {
    const i = step;
    const t = TURNS[i];
    setPending({ i, s: 0 });
    t.thinking.forEach((_, k) => k > 0 && timers.current.push(setTimeout(() => setPending({ i, s: k }), k * STEP_MS)));
    timers.current.push(setTimeout(() => { setPending(null); setStep(i + 1); }, t.thinking.length * STEP_MS + 300));
  };
  const reset = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setPending(null);
    setStep(0);
  };
  const caseState = Object.assign({}, ...TURNS.slice(0, step).map((t) => t.update || {}));

  return (
    <div className="min-h-screen">
      <TopBar />
      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-6 grid md:grid-cols-[1fr_260px] lg:grid-cols-[1fr_300px] gap-5">
        <section className="flex flex-col rounded-2xl border border-border bg-card h-[calc(100vh-7.5rem)] min-h-[520px]">
          <header className="flex items-center justify-between px-5 py-3.5 border-b border-border">
            <div>
              <div className="text-sm font-medium">Dad's Promacta appeal</div>
              <div className="text-xs text-muted-foreground">Sample case · AI replies simulated</div>
            </div>
            <button onClick={reset} className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
              <RotateCcw className="h-3.5 w-3.5" /> Restart
            </button>
          </header>
          <div ref={threadRef} className="flex-1 overflow-y-auto px-5 py-6">
            <Thread step={step} pending={pending} />
          </div>
          <div className="border-t border-border p-4">
            <Composer step={step} busy={!!pending} onSend={send} onReset={reset} />
          </div>
        </section>
        <CaseFilePanel state={caseState} />
      </main>
    </div>
  );
}