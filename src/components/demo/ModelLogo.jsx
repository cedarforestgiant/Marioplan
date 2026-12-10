import { useId } from "react";
import { cn } from "@/lib/utils";

const ABLITERATED = "https://base44.app/api/apps/6b1496c3c636faf3cc49156a/files/mp/public/6b1496c3c636faf3cc49156a/98007a247c50f2d4dc69c35b1713ce4e_abliterated-icon.png";

// Gemini 4 Neon: Gemini sparkle. Opus 5.5: Claude starburst. Abliterated: Weightless icon.
export default function ModelLogo({ id, className }) {
  const gid = useId();
  const base = cn("h-4 w-4 shrink-0", className);
  if (id === "ablit") return <img src={ABLITERATED} alt="" aria-hidden="true" className={cn(base, "object-contain")} />;
  return (
    <svg viewBox="0 0 24 24" className={base} aria-hidden="true">
      {id === "astro" && (
        <>
          <defs>
            <linearGradient id={gid} x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#1C7DFF" />
              <stop offset="0.55" stopColor="#7B6CF6" />
              <stop offset="1" stopColor="#C774E8" />
            </linearGradient>
          </defs>
          <path d="M12 2C12 7.5 16.5 12 22 12C16.5 12 12 16.5 12 22C12 16.5 7.5 12 2 12C7.5 12 12 7.5 12 2Z" fill={`url(#${gid})`} />
        </>
      )}
      {id === "opos" &&
        Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x="11" y="2" width="2" height={i % 2 ? 8 : 10} rx="1" fill="#D97757" transform={`rotate(${i * 30} 12 12)`} />
        ))}
    </svg>
  );
}