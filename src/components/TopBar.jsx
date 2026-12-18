import { Link } from "@tanstack/react-router";
import { WAITLIST_ENABLED } from "@/lib/waitlist";
import { asset } from "@/lib/site";

const LOGO = asset("images/marioplan-logo.png");

export default function TopBar() {
  return (
    <header className="border-b border-border/70 bg-background/80 backdrop-blur sticky top-0 z-20">
      <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center" aria-label="Marioplan home">
          <img src={LOGO} alt="Marioplan" width="347" height="96" className="h-7 sm:h-8 w-auto" />
        </Link>
        {WAITLIST_ENABLED && (
          <Link to="/" hash="waitlist"
            className="inline-flex items-center rounded-full bg-primary text-primary-foreground px-4 h-9 text-[13px] font-medium hover:bg-primary/90 transition">
            Get early access
          </Link>
        )}
      </div>
    </header>
  );
}
