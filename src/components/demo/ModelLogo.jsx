import { cn } from "@/lib/utils";

// Neutral glyphs for the demo's fictional models. General: circle. Reasoning: diamond. Medical documents: page with a cross.
export default function ModelLogo({ id, className }) {
  const base = cn("h-4 w-4 shrink-0", className);
  return (
    <svg viewBox="0 0 24 24" className={base} aria-hidden="true">
      {id === "astro" && <circle cx="12" cy="12" r="8" fill="none" stroke="#E11D48" strokeWidth="2.5" />}
      {id === "opos" && <path d="M12 3 21 12 12 21 3 12Z" fill="none" stroke="#7C3AED" strokeWidth="2.5" strokeLinejoin="round" />}
      {id === "ablit" && (
        <>
          <path d="M6 3h8l4 4v14H6Z" fill="none" stroke="#059669" strokeWidth="2" strokeLinejoin="round" />
          <path d="M12 10v6M9 13h6" stroke="#059669" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}
