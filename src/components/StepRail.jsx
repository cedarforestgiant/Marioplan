import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { STEPS } from "@/lib/caseData";

export default function StepRail({ current }) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current?.querySelector('[data-active="true"]')?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [current]);
  return (
    <nav ref={ref} className="flex gap-1 overflow-x-auto -mb-px">
      {STEPS.map((s) => {
        const active = s.n === current;
        const done = s.n < current;
        return (
          <Link key={s.n} to="/case/$step" params={{ step: String(s.n) }} data-active={active}
            className={cn(
              "shrink-0 rounded-t-lg border border-b-0 px-4 py-2.5 text-sm transition-colors whitespace-nowrap",
              active ? "bg-card border-border text-foreground" : "bg-transparent border-transparent text-muted-foreground hover:text-foreground"
            )}>
            <span className={cn("font-mono text-[11px] mr-2", active || done ? "text-primary" : "")}>0{s.n}</span>
            {s.tab}
          </Link>
        );
      })}
    </nav>
  );
}