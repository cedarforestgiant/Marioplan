import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// Every paper scene is laid out on a fixed 440×480 canvas and scaled to fit the space it gets.
export const DESK_W = 440;
export const DESK_H = 480;

export default function Desk({ className, children }) {
  const ref = useRef(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width && height) setScale(Math.min(1.1, width / DESK_W, height / DESK_H));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn("relative h-full w-full", className)}>
      <div className="absolute left-1/2 top-1/2"
        style={{ width: DESK_W, height: DESK_H, transform: `translate(-50%, -50%) scale(${scale})` }}>
        {children}
      </div>
    </div>
  );
}
