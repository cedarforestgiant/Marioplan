import { CASES } from "@/lib/cases";
import { cn } from "@/lib/utils";

function Row({ label, children, on }) {
  return (
    <div className={cn("py-3 border-t border-border transition-opacity", on ? "opacity-100" : "opacity-40")}>
      <div className="text-xs font-medium text-muted-foreground">{label}</div>
      <div className="mt-1 text-sm">{on ? children : "—"}</div>
    </div>
  );
}

export default function CaseFilePanel({ caseId = "promacta", state }) {
  const { kase, panel } = CASES[caseId];
  const approved = state.outcome;
  return (
    <aside className="rounded-2xl border border-border bg-card p-5 h-fit">
      <div className="text-xs font-medium text-muted-foreground">Case file</div>
      <div className="mt-2 font-heading text-xl leading-tight">{kase.medication}</div>
      <div className="text-xs text-muted-foreground mt-0.5">{kase.tier}</div>
      <span className={cn("mt-3 inline-block text-xs font-medium px-2.5 py-1 rounded-full border",
        approved ? "bg-accent text-accent-foreground border-primary/30" : "bg-amber-50 text-amber-800 border-amber-200")}>
        {state.status || "Request denied"}
      </span>
      <div className="mt-4">
        {panel.showModel && <Row label="AI model" on={!!state.model}>{state.model}</Row>}
        <Row label="Objection" on={state.objection}>{panel.objection}</Row>
        <Row label="PA criteria" on={!!state.criteria}>{state.criteria} of {panel.total} documented</Row>
        <Row label="Connected records" on={!!state.criteria}>
          {panel.connections.map((c) => <div key={c} className="text-xs">{c}</div>)}
        </Row>
        <Row label="New sources" on={state.sources}>
          {panel.newSources.map((s) => <div key={s} className="text-xs">{s}</div>)}
        </Row>
        <Row label="Care team brief" on={!!state.brief}>{state.brief}<div className="text-xs text-muted-foreground mt-0.5">Appeal due {kase.appealDeadline}</div></Row>
        {panel.hasOutcome && <Row label="Outcome" on={state.outcome}>Appeal approved</Row>}
      </div>
    </aside>
  );
}