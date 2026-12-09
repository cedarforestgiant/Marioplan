import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { ASSISTANTS, getAssistant } from "@/lib/assistants";

export default function NextAssistants({ selected }) {
  const ref = useRef(null);
  const picked = getAssistant(selected);
  const others = ASSISTANTS.filter((a) => !a.live);

  useEffect(() => {
    if (!picked || picked.live) return;
    // Wait for the router's scroll-to-top on navigation before jumping down.
    const t = setTimeout(() => ref.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
    return () => clearTimeout(t);
  }, [picked]);

  return (
    <section ref={ref} id="next" className="border-t border-border py-14 scroll-mt-20">
      <h2 className="font-heading text-2xl">
        {picked && !picked.live ? `${picked.name} isn't connected yet` : "Which assistant should we connect next?"}
      </h2>
      <p className="mt-3 text-muted-foreground leading-relaxed max-w-2xl">
        Muse is our first integration. Before we connect Marioplan to other assistants, we want to hear from the
        patients, families and care teams who would use them. Tell us which assistant you rely on, and we'll enable
        the most requested ones first.
      </p>
      <ul className="mt-8 flex flex-wrap gap-2">
        {others.map((a) => (
          <li key={a.id} className={cn("text-sm px-3.5 py-1.5 rounded-full border",
            a.id === picked?.id ? "bg-accent text-accent-foreground border-primary/30" : "bg-card border-border")}>
            {a.name} <span className="text-muted-foreground">(not yet available)</span>
          </li>
        ))}
      </ul>
    </section>
  );
}