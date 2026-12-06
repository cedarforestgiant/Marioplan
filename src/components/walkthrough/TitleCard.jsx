import { useEffect } from "react";
import { motion } from "framer-motion";

export default function TitleCard({ eyebrow, title, sub, ms, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, ms);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="min-h-screen grid place-items-center bg-background px-6">
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center max-w-3xl">
        <span className="mx-auto h-12 w-12 rounded-xl bg-primary text-primary-foreground grid place-items-center font-heading text-2xl">M</span>
        {eyebrow && <div className="mt-6 text-sm font-medium text-primary">{eyebrow}</div>}
        <h1 className="mt-3 font-heading text-4xl sm:text-6xl tracking-tight leading-[1.05]">{title}</h1>
        {sub && <p className="mt-5 text-lg sm:text-xl text-muted-foreground leading-relaxed">{sub}</p>}
      </motion.div>
    </div>
  );
}