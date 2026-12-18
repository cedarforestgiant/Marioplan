import { Link } from "@tanstack/react-router";
import { SAFETY } from "@/lib/caseData";

// Shared page footer: the safety note plus links to the site's legal pages.
export default function SiteFooter() {
  return (
    <footer className="border-t border-border py-8 text-xs text-muted-foreground leading-relaxed">
      <p>{SAFETY}</p>
      <nav aria-label="Legal" className="mt-3">
        <Link to="/terms" className="underline underline-offset-2 hover:text-foreground transition">Terms and conditions</Link>
      </nav>
    </footer>
  );
}
