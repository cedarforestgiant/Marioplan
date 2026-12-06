import { Link } from "@tanstack/react-router";
import { CASES } from "@/lib/cases";
import { cn } from "@/lib/utils";

export default function CaseSwitcher({ active }) {
  return (
    <nav className="rounded-2xl border border-border bg-card p-2">
      <div className="px-3 pt-2 pb-1.5 text-xs font-medium text-muted-foreground">Dad's cases</div>
      {Object.values(CASES).map((c) => (
        <Link key={c.id} to={c.path}
          className={cn("block rounded-xl px-3 py-2 transition", active === c.id ? "bg-accent text-accent-foreground" : "hover:bg-secondary")}>
          <div className="text-sm font-medium">{c.label}</div>
          <div className="text-xs text-muted-foreground">{c.sub}</div>
        </Link>
      ))}
    </nav>
  );
}