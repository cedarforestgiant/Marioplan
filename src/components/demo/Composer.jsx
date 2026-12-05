import { useNavigate } from "@tanstack/react-router";
import { ArrowUp, Paperclip, CheckCircle2 } from "lucide-react";
import { TURNS } from "@/lib/demoScript";

export default function Composer({ step, busy, onSend }) {
  const navigate = useNavigate();
  const next = TURNS[step];
  if (!next) {
    return (
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm text-muted-foreground">Case approved.</span>
        <button onClick={() => navigate({ to: "/dashboard" })} className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 h-10 text-sm font-medium hover:bg-primary/90">
          <CheckCircle2 className="h-4 w-4" /> Finish
        </button>
      </div>
    );
  }
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground mb-2">Suggested reply · {step + 1} of {TURNS.length}</div>
      <button onClick={onSend} disabled={busy}
        className="w-full flex items-center gap-3 rounded-2xl border border-border bg-background px-4 py-3 text-left hover:border-primary/50 transition disabled:opacity-50">
        {next.attachments && <Paperclip className="h-4 w-4 text-muted-foreground shrink-0" />}
        <span className="flex-1 text-sm">{next.reply}{next.attachments && <span className="text-muted-foreground"> · {next.attachments.length} file{next.attachments.length > 1 ? "s" : ""}</span>}</span>
        <span className="h-8 w-8 rounded-full bg-primary text-primary-foreground grid place-items-center shrink-0"><ArrowUp className="h-4 w-4" /></span>
      </button>
    </div>
  );
}