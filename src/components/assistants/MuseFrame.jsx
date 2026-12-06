import { motion } from "framer-motion";
import { Paperclip, Plug, CheckCircle2, Sparkles } from "lucide-react";

export default function MuseFrame({ f }) {
  const base = { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 } };
  if (f.who === "user") {
    return (
      <motion.div {...base} className="flex flex-col items-end gap-1">
        {f.attachment && <span className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-0.5 text-[11px] text-white/80"><Paperclip className="h-3 w-3" />{f.attachment}</span>}
        <div className="max-w-[80%] rounded-2xl rounded-br-md bg-violet-500 text-white px-3.5 py-2 text-sm">{f.text}</div>
      </motion.div>
    );
  }
  if (f.who === "muse") {
    return (
      <motion.div {...base} className="flex gap-2.5">
        <span className="h-7 w-7 shrink-0 rounded-full bg-violet-500/20 text-violet-300 grid place-items-center"><Sparkles className="h-3.5 w-3.5" /></span>
        <p className="max-w-[85%] text-sm text-white/90 pt-1">{f.text}</p>
      </motion.div>
    );
  }
  if (f.who === "tool") {
    return (
      <motion.div {...base} className="ml-9 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs text-white/70">
        <Plug className="h-3.5 w-3.5 text-primary" />
        Calling <span className="text-white">{f.tool}</span><span className="text-white/50">({f.args})</span>
      </motion.div>
    );
  }
  return (
    <motion.div {...base} className="ml-9 rounded-xl bg-card text-card-foreground p-3 max-w-sm">
      <div className="flex items-center gap-2 text-sm font-medium">
        <span className="h-5 w-5 rounded bg-primary text-primary-foreground grid place-items-center font-heading text-xs">M</span>
        {f.title}
        <CheckCircle2 className="h-4 w-4 text-primary ml-auto" />
      </div>
      <ul className="mt-1.5 space-y-0.5 text-xs text-muted-foreground">{f.lines.map((l) => <li key={l}>{l}</li>)}</ul>
    </motion.div>
  );
}