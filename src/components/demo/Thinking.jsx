import { Check, Loader2 } from "lucide-react";
import { Avatar } from "@/components/demo/Message";

export default function Thinking({ lines, current }) {
  return (
    <div className="flex gap-3">
      <Avatar />
      <ul className="space-y-1.5 pt-1.5">
        {lines.slice(0, current + 1).map((l, i) => (
          <li key={l} className="flex items-center gap-2 text-sm text-muted-foreground">
            {i < current ? <Check className="h-3.5 w-3.5 text-primary" /> : <Loader2 className="h-3.5 w-3.5 animate-spin text-primary" />}
            {l}
          </li>
        ))}
      </ul>
    </div>
  );
}