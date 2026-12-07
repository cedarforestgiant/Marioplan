import { useNavigate } from "@tanstack/react-router";
import { ArrowUp, Paperclip, CheckCircle2 } from "lucide-react";
import ModelPicker from "@/components/demo/ModelPicker";
import TypingText from "@/components/demo/TypingText";

export default function Composer({ turns, step, busy, onSend, model, onModel, endText, finish }) {
  const navigate = useNavigate();
  const next = turns[step];
  if (!next) {
    return (
      <div className="flex items-center justify-between gap-3 min-h-10">
        <span className="text-sm text-muted-foreground">{endText}</span>
        {finish && (
          <button onClick={() => navigate({ to: finish })} className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 h-10 text-sm font-medium hover:bg-primary/90">
            <CheckCircle2 className="h-4 w-4" /> Finish
          </button>
        )}
      </div>
    );
  }
  const blocked = next.needsModel && model !== next.needsModel;
  return (
    <div>
      <div className="text-xs font-medium text-muted-foreground mb-2">Suggested reply ({step + 1} of {turns.length})</div>
      <div className="flex items-center gap-2">
        <ModelPicker value={model} onChange={onModel} highlight={blocked && !busy} />
        <button onClick={onSend} disabled={busy || blocked}
          className="flex-1 min-w-0 flex items-center gap-3 rounded-2xl border border-border bg-background px-4 h-14 text-left hover:border-primary/50 transition disabled:opacity-50">
          {next.attachments && <Paperclip className="h-4 w-4 text-muted-foreground shrink-0" />}
          <span className="flex-1 text-sm truncate"><TypingText text={next.reply} />{next.attachments && <span className="text-muted-foreground"> ({next.attachments.length} file{next.attachments.length > 1 ? "s" : ""})</span>}</span>
          <span className="h-8 w-8 rounded-full bg-primary text-primary-foreground grid place-items-center shrink-0"><ArrowUp className="h-4 w-4" /></span>
        </button>
      </div>
      {blocked && !busy && <p className="mt-2 text-xs text-amber-800">{next.blockedHint}</p>}
    </div>
  );
}