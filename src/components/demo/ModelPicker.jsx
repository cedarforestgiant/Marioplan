import { Check, ChevronDown } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import ModelLogo from "@/components/demo/ModelLogo";
import { MODELS, modelById } from "@/lib/models";
import { cn } from "@/lib/utils";

export default function ModelPicker({ value, onChange, highlight }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button aria-label={`Choose model (current: ${modelById(value).name})`}
          className={cn("inline-flex items-center gap-1 sm:gap-2 rounded-2xl border border-border bg-background px-2 sm:px-3 h-14 text-sm font-medium hover:border-primary/50 transition shrink-0",
            highlight && "ring-2 ring-primary ring-offset-2 ring-offset-card animate-pulse")}>
          <ModelLogo id={value} className="h-5 w-5" />
          <span className="hidden sm:inline">{modelById(value).name}</span>
          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" side="top" className="w-72 max-w-[calc(100vw-2rem)]">
        <DropdownMenuLabel className="text-xs text-muted-foreground font-medium">Top models</DropdownMenuLabel>
        {MODELS.map((m) => (
          <DropdownMenuItem key={m.id} onSelect={() => onChange(m.id)} className="gap-3 py-2">
            <ModelLogo id={m.id} className="h-5 w-5" />
            <div className="flex-1">
              <div className="text-sm font-medium">{m.name}</div>
              <div className="text-xs text-muted-foreground">{m.desc}</div>
            </div>
            {m.id === value && <Check className="h-4 w-4 text-primary" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}