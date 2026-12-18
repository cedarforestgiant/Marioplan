import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

// Shared paper props for the "How it works" scenes. All drawn in code: no image assets.

const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.1 0 0 0 0 0.12 0 0 0 0 0.18 0 0 0 .07 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export const INK = "hsl(var(--primary))";
const EASE = [0.22, 1, 0.36, 1];

// Torn bottom edge, deterministic so server and client render match.
const TORN = (() => {
  const pts = ["0% 0%", "100% 0%"];
  const jag = [0, 2.2, 0.6, 3, 1.2, 2.6, 0.4, 1.8, 3.2, 0.8, 2.4, 1, 2.9, 0.3, 2, 1.5, 3.1, 0.7, 2.3, 1.1, 2.7];
  jag.forEach((d, i) => pts.push(`${100 - (i * 100) / (jag.length - 1)}% calc(100% - ${d * 4}px)`));
  return `polygon(${pts.join(", ")})`;
})();

// `behind` and `attached` (the two halves of a paperclip, say) render under and over the sheet,
// outside its clipping, so they can stick out past the edge.
export function Sheet({ className, style, torn = false, behind, attached, children }) {
  return (
    <div className={cn("absolute", torn ? "drop-shadow-[0_18px_22px_rgba(15,27,45,0.18)]" : "")} style={style}>
      {behind}
      <div className={cn("relative h-full overflow-hidden bg-card text-card-foreground",
        torn ? "rounded-t-[3px]" : "rounded-[3px] border border-border/80 shadow-[0_24px_48px_-24px_rgba(15,27,45,0.35)]", className)}
        style={torn ? { clipPath: TORN } : undefined}>
        <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: GRAIN }} />
        <div className="relative h-full">{children}</div>
      </div>
      {attached}
    </div>
  );
}

// Animates in when its scene becomes active; `still` renders the settled state with no motion.
export function Drop({ active, still, delay = 0, from = { y: 24, opacity: 0 }, className, style, children }) {
  return (
    <motion.div className={cn("absolute inset-0", className)} style={style}
      initial={still ? false : from} animate={active || still ? { y: 0, x: 0, opacity: 1, rotate: 0 } : from}
      transition={still ? { duration: 0 } : { duration: 0.6, delay: active ? delay : 0, ease: EASE }}>
      {children}
    </motion.div>
  );
}

// A hand-drawn loop around whatever it wraps.
export function HandCircle({ active, still, delay = 0.5, className, children }) {
  return (
    <span className={cn("relative inline-block", className)}>
      {children}
      <svg className="pointer-events-none absolute -inset-x-3 -inset-y-2.5 h-[calc(100%+1.25rem)] w-[calc(100%+1.5rem)] overflow-visible"
        viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
        <motion.path d="M28 8 C 70 -2, 170 0, 192 22 C 206 40, 150 58, 96 57 C 40 56, 4 46, 6 28 C 8 12, 40 4, 78 5"
          fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" vectorEffect="non-scaling-stroke"
          initial={still ? false : { pathLength: 0 }} animate={{ pathLength: active || still ? 1 : 0 }}
          transition={{ duration: 0.9, delay: active ? delay : 0, ease: "easeInOut" }} />
      </svg>
    </span>
  );
}

// Highlighter sweep. A background (not an overlay) so it follows the text line by line when it wraps.
export function Highlight({ active, still, delay = 0.35, children }) {
  return (
    <motion.span className="bg-no-repeat px-0.5"
      style={{ backgroundImage: "linear-gradient(rgb(253 230 138 / 0.75), rgb(253 230 138 / 0.75))" }}
      initial={still ? false : { backgroundSize: "0% 100%" }}
      animate={{ backgroundSize: active || still ? "100% 100%" : "0% 100%" }}
      transition={{ duration: 1.2, delay: active ? delay : 0, ease: "easeInOut" }}>
      {children}
    </motion.span>
  );
}

export function Note({ active, still, delay = 0.9, className, children }) {
  return (
    <motion.div className={cn("absolute font-hand text-[22px] leading-none", className)} style={{ color: INK }}
      initial={still ? false : { opacity: 0 }} animate={{ opacity: active || still ? 1 : 0 }}
      transition={{ duration: 0.5, delay: active ? delay : 0 }}>
      {children}
    </motion.div>
  );
}

// Grey placeholder lines standing in for body text.
export function Lines({ widths, className }) {
  return (
    <div className={cn("space-y-[7px]", className)}>
      {widths.map((w, i) => <div key={i} className="h-[5px] rounded-full bg-foreground/[0.09]" style={{ width: `${w}%` }} />)}
    </div>
  );
}
