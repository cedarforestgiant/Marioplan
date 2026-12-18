import { Link } from "@tanstack/react-router";
import { WAITLIST_ENABLED } from "@/lib/waitlist";

const LOGO = "https://base44.app/api/apps/6b1496c3c636faf3cc49156a/files/mp/public/6b1496c3c636faf3cc49156a/0a6b7e0299e26bbac7441fdb1abd1f91_marioplan-logo.png";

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
