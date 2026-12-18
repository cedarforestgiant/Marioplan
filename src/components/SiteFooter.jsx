import { Link } from "@tanstack/react-router";
import { SAFETY } from "@/lib/caseData";
import { CONTACT_EMAIL, LEGAL_ENTITY } from "@/lib/site";

const LINK = "underline underline-offset-2 hover:text-foreground transition";

// Shared page footer: the safety note, the non-affiliation statement, and links to the legal pages and contact.
export default function SiteFooter() {
  return (
    <footer className="border-t border-border py-8 text-xs text-muted-foreground leading-relaxed">
      <p>{SAFETY}</p>
      <p className="mt-2">
        Marioplan is not affiliated with or endorsed by Medicare, CMS or any government agency. It doesn't provide medical or legal advice.
      </p>
      <nav aria-label="Site" className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
        <Link to="/terms" className={LINK}>Terms and conditions</Link>
        <Link to="/privacy" className={LINK}>Privacy policy</Link>
        <a href={`mailto:${CONTACT_EMAIL}`} className={LINK}>{CONTACT_EMAIL}</a>
        {/* The page font (Atkinson Hyperlegible Next) draws zero with a slash, which makes a year read like code.
            Set the year in Inter, scaled to Atkinson's size, so it reads as ordinary text. */}
        <span>© <span className="font-body text-[0.94em]">2026</span> {LEGAL_ENTITY}</span>
      </nav>
    </footer>
  );
}
