import { useEffect, useRef, useState } from "react";
import { Play, RotateCcw, Sparkles } from "lucide-react";
import MuseFrame from "@/components/assistants/MuseFrame";
import { MUSE_FRAMES } from "@/lib/museScript";

const FRAME_MS = 1700;

// A simulated walkthrough "video": scripted frames played on a timer.
export default function MuseVideo({ autoplay, onDone }) {
  const [shown, setShown] = useState(0);
  const [playing, setPlaying] = useState(false);
  const bodyRef = useRef(null);
  const done = shown >= MUSE_FRAMES.length;

  useEffect(() => {
    if (autoplay) setPlaying(true);
  }, [autoplay]);
  useEffect(() => {
    if (!done || !onDone) return;
    const t = setTimeout(onDone, 3500);
    return () => clearTimeout(t);
  }, [done]);

  useEffect(() => {
    if (!playing || done) return setPlaying(false);
    const t = setTimeout(() => setShown((s) => s + 1), shown === 0 ? 300 : FRAME_MS);
    return () => clearTimeout(t);
  }, [playing, shown, done]);
  useEffect(() => {
    const el = bodyRef.current;
    el?.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [shown]);

  const play = () => { if (done) setShown(0); setPlaying(true); };

  return (
    <div className="relative rounded-2xl overflow-hidden bg-slate-900 shadow-[0_30px_60px_-30px_rgba(15,27,45,0.5)] aspect-[16/11] sm:aspect-video flex flex-col">
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/10 text-white/80 text-sm">
        <Sparkles className="h-4 w-4 text-violet-300" /> Muse
        <span className="ml-auto text-xs text-white/50">Simulated walkthrough</span>
      </div>
      <div ref={bodyRef} className="flex-1 overflow-y-auto p-4 space-y-3">
        {MUSE_FRAMES.slice(0, shown).map((f, i) => <MuseFrame key={i} f={f} />)}
      </div>
      <div className="h-1 bg-white/10"><div className="h-full bg-primary transition-all duration-500" style={{ width: `${(shown / MUSE_FRAMES.length) * 100}%` }} /></div>
      {!playing && !(autoplay && done) && (
        <button onClick={play} className="absolute inset-0 grid place-items-center bg-slate-900/40 group" aria-label={done ? "Replay video" : "Play video"}>
          <span className="h-16 w-16 rounded-full bg-primary text-primary-foreground grid place-items-center shadow-lg transition group-hover:scale-105">
            {done ? <RotateCcw className="h-6 w-6" /> : <Play className="h-6 w-6 ml-1" />}
          </span>
        </button>
      )}
    </div>
  );
}