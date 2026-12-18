import { createFileRoute } from "@tanstack/react-router";
import LegalPage from "@/components/legal/LegalPage";
import { LEGAL_ENTITY, pageHead } from "@/lib/site";

// Update LAST_UPDATED whenever the text below changes.
const LAST_UPDATED = "December 18, 2026";

// Who serves the site. If hosting moves (for example to Cloudflare Pages), update this paragraph and LAST_UPDATED.
const HOSTING =
  "The site is hosted on GitHub Pages, run by GitHub, Inc. Like any web host, GitHub receives your IP address and basic request details (such as the page requested and your browser type) when you visit, and may keep them in its logs for security and operations. See GitHub's privacy statement for details.";

export const Route = createFileRoute("/privacy")({
  head: () => pageHead({
    title: "Privacy policy | Marioplan",
    description: "What information the Marioplan website collects, who receives it, and how to have it removed.",
    path: "/privacy/",
  }),
  component: PrivacyPage,
});

const SECTIONS = [
  {
    title: "Summary",
    body: [
      `The Marioplan website is run by ${LEGAL_ENTITY} (“we”, “us”). Marioplan is in early development. The only personal information this website asks for is your email address, and optionally your role, when you join the early access waitlist. We use it only to contact you about Marioplan. We don't sell it, and we don't use advertising or analytics trackers.`,
    ],
  },
  {
    title: "The early access waitlist",
    body: [
      "When you join the waitlist, we collect your email address, the role you choose (for example family caregiver, patient or clinician) if you choose one, and the date you signed up.",
      "We use this to email you about Marioplan, including when early access opens, and to understand who the product should serve first. We don't share it with anyone except the service that stores it, described below.",
      "The waitlist is stored in a database run by Supabase, Inc. Supabase processes it on our behalf and doesn't use it for its own purposes. Website visitors can add a signup but can't read the list.",
      "Please don't send health information, records or details about a case through the waitlist. The demo doesn't collect anything you type or choose: it runs entirely in your browser with sample data.",
    ],
  },
  {
    title: "Services that see your visit",
    body: [
      HOSTING,
      "The site's fonts are loaded from Google Fonts, run by Google LLC. Your browser requests them directly from Google, which receives your IP address and browser details. See Google's privacy policy for details.",
    ],
  },
  {
    title: "Cookies",
    body: [
      "The site doesn't set cookies for advertising or analytics. If that ever changes, we'll update this policy first.",
    ],
  },
  {
    title: "How long we keep it",
    body: [
      "We keep waitlist signups until Marioplan launches or the waitlist closes, or until you ask us to remove yours, whichever comes first.",
    ],
  },
  {
    title: "Your choices",
    body: [
      "You can ask us at any time to see, correct or delete the information we hold about you, or to take you off the waitlist. Email us from the address you signed up with and we'll do it. Every email we send about early access will also include a way to unsubscribe.",
    ],
  },
  {
    title: "Children",
    body: [
      "The site isn't meant for children under 13, and we don't knowingly collect their information.",
    ],
  },
  {
    title: "Changes to this policy",
    body: [
      "We'll update this policy as Marioplan develops, and change the date at the top of this page when we do. If we ever want to use your information in a way this policy doesn't cover, we'll ask you first.",
    ],
  },
];

function PrivacyPage() {
  return <LegalPage title="Privacy policy" lastUpdated={LAST_UPDATED} sections={SECTIONS} contactLine="Questions, or want your information removed? Email us at" />;
}
