import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import TopBar from "@/components/TopBar";
import Thread from "@/components/demo/Thread";
import Composer from "@/components/demo/Composer";
import CaseFilePanel from "@/components/demo/CaseFilePanel";
import CaseSwitcher from "@/components/demo/CaseSwitcher";
import { CASES } from "@/lib/cases";

const STEP_MS = 900;

export default function DemoChat({ caseId, autoplay, onDone }) {
  const c = CASES[caseId];
  const [step, setStep] = useState(0);
  const [pending, setPending] = useState(null);
  const [extras, setExtras] = useState([]); // repeated refusals, shown before the turn they held back
  const [model, setModel] = useState("astro");
  const timers = useRef([]);
  const threadRef = useRef(null);

  useEffect(() => {
    const el = threadRef.current;
    requestAnimationFrame(() => el?.scrollTo({ top: el.scrollHeight, behavior: "smooth" }));
  }, [step, pending, extras]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // A turn sent again after a refusal shows its retry message ("Try again").
  const turns = c.turns.map((t, i) => (t.retry && extras.some((x) => x.before === i) ? { ...t, ...t.retry } : t));

  const send = () => {
    const i = step;
    const turn = turns[i];
    const refused = turn.needsModel && model !== turn.needsModel;
    const t = refused ? { reply: turn.reply, attachments: turn.attachments, ...turn.refuse(model) } : turn;
    setPending({ t, s: 0 });
    t.thinking.forEach((_, k) => k > 0 && timers.current.push(setTimeout(() => setPending({ t, s: k }), k * STEP_MS)));
    timers.current.push(setTimeout(() => {
      setPending(null);
      if (refused) setExtras((e) => [...e, { before: i, t }]);
      else setStep(i + 1);
    }, t.thinking.length * STEP_MS + 300));
  };
  const reset = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setPending(null);
    setExtras([]);
    setStep(0);
    setModel("astro");
  };
  // Walkthrough mode: plays the script by itself, switching models when a turn needs it.
  useEffect(() => {
    if (!autoplay || pending) return;
    const next = c.turns[step];
    // Lets the default model refuse once before switching, so the walkthrough shows the refusal.
    const t = !next
      ? setTimeout(onDone, 4000)
      : next.needsModel && model !== next.needsModel && extras.some((x) => x.before === step)
        ? setTimeout(() => setModel(next.needsModel), 2500)
        : setTimeout(send, step === 0 || next.needsModel ? 1500 : 4500);
    return () => clearTimeout(t);
  }, [autoplay, step, pending, model, extras]);

  const caseState = Object.assign({}, ...c.turns.slice(0, step).map((t) => t.update || {}));

  return (
    <div className="min-h-screen">
      <TopBar />
      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-6 grid md:grid-cols-[minmax(0,1fr)_260px] lg:grid-cols-[minmax(0,1fr)_300px] gap-5">
        <section className="min-w-0 flex flex-col rounded-2xl border border-border bg-card h-[calc(100vh-7.5rem)] min-h-[520px]">
          <header className="flex items-center justify-between px-5 py-3.5 border-b border-border">
            <div>
              <div className="text-sm font-medium">{c.title}</div>
              <div className="text-xs text-muted-foreground">Sample case with simulated AI replies</div>
            </div>
            <button onClick={reset} className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
              <RotateCcw className="h-3.5 w-3.5" /> Restart
            </button>
          </header>
          <div ref={threadRef} className="flex-1 overflow-y-auto px-5 py-6">
            <Thread intro={c.intro} turns={turns} step={step} pending={pending} extras={extras} />
          </div>
          <div className="border-t border-border p-3 sm:p-4">
            <Composer turns={turns} step={step} busy={!!pending} onSend={send} model={model} onModel={setModel} endText={c.endText} finish={c.finish} />
          </div>
        </section>
        <div className="space-y-4">
          <CaseSwitcher active={caseId} />
          <CaseFilePanel caseId={caseId} state={caseState} />
        </div>
      </main>
    </div>
  );
}