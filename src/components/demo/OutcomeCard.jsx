import { CheckCircle2 } from "lucide-react";

export default function OutcomeCard() {
  return (
    <div className="rounded-xl border border-primary/25 bg-accent p-4 flex items-center gap-3">
      <CheckCircle2 className="h-7 w-7 text-primary shrink-0" />
      <div>
        <div className="font-heading text-xl">Appeal approved</div>
        <div className="text-xs text-accent-foreground/80">Letters by his doctor and pharmacist, with evidence surfaced by Marioplan</div>
      </div>
    </div>
  );
}