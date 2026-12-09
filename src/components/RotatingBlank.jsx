import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const PHRASES = ["missing clinical records", "expert second opinions", "a fair review of their case"];

// Handwritten fill-in-the-blank: each phrase "writes" itself in left to right, then swaps.
export default function RotatingBlank() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % PHRASES.length), 7000);
    return () => clearInterval(t);
  }, []);

  return (
    <span className="ink-soft relative inline-grid align-baseline border-b-2 border-dashed border-primary/40 px-1">
      <svg aria-hidden width="0" height="0" className="absolute">
        <filter id="ink-soft">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="1.6" />
          <feGaussianBlur stdDeviation="0.2" />
        </filter>
      </svg>
      {/* Invisible copies reserve the widest phrase so the line never jumps */}
      {PHRASES.map((p) => (
        <span key={p} aria-hidden className="invisible col-start-1 row-start-1 font-hand text-[1.45em] leading-none whitespace-nowrap pr-2">{p}</span>
      ))}
      <AnimatePresence mode="wait">
        <motion.span key={PHRASES[i]}
          initial={{ clipPath: "inset(0 100% 0 0)", opacity: 1 }}
          animate={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="col-start-1 row-start-1 font-hand text-[1.45em] leading-none text-primary whitespace-nowrap pr-2">
          {PHRASES[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}