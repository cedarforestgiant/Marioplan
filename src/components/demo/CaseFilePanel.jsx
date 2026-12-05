import { CASE, RECORDS, POINTS } from "@/lib/caseData";
import { cn } from "@/lib/utils";

function Row({ label, children, on }) {
  return (
    <div className={cn("py-3 border-t border-border transition-opacity", on ? "opacity-100" : "opacity-40")}>
      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">{label}</div>
      <div className="mt-1 text-sm">{on ? children : "—"}</div>
    </div>
  );
}

export default function CaseFilePanel({ state }) {
  const approved = state.outcome;
  return (
    <aside className="rounded-2xl border border-border bg-card p-5 h-fit">
      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Case file</div>
      <div className="mt-2 font-heading text-xl">{CASE.medication}</div>
      <div className="text-xs text-muted-foreground">{CASE.tier}</div>
      <span className={cn("mt-3 inline-block font-mono text-[10px] uppercase tracking-[0.12em] px-2 py-1 rounded border",
        approved ? "bg-accent text-accent-foreground border-primary/30" : "bg-amber-50 text-amber-800 border-amber-200")}>
        {state.status || "Denied · 1st appeal"}
      </span>
      <div className="mt-4">
        <Row label="Objection" on={state.objection}>Preferred-medication rationale missing</Row>
        <Row label="New sources" on={state.sources}>
          {RECORDS.map((r) => <div key={r.id} className="text-xs"><span className="font-mono text-primary mr-1">{r.id}</span>{r.title}</div>)}
        </Row>
        <Row label="Evidence" on={state.evidence}>{POINTS.length} points, all cited</Row>
        <Row label="Care team brief" on={state.brief}>Shared with doctor & pharmacist</Row>
        <Row label="Outcome" on={state.outcome}>Appeal approved</Row>
      </div>
    </aside>
  );
}