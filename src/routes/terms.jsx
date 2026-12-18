import { createFileRoute } from "@tanstack/react-router";
import TopBar from "@/components/TopBar";
import SiteFooter from "@/components/SiteFooter";

// Update LAST_UPDATED whenever the text below changes.
const LAST_UPDATED = "December 18, 2026";
// Where visitors send questions about these terms. Leave empty to hide the contact section.
const CONTACT_EMAIL = "";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms and conditions | Marioplan" }] }),
  component: TermsPage,
});

const SECTIONS = [
  {
    title: "About these terms",
    body: [
      "These terms and conditions govern your use of the Marioplan website at marioplan.com, including the demo, the walkthrough and the early access waitlist (together, the “Site”). By using the Site, you agree to these terms. If you do not agree, please do not use the Site.",
    ],
  },
  {
    title: "Marioplan is in early development",
    body: [
      "Marioplan is not yet available for real cases. The demo and walkthrough use sample patients, sample records and simulated responses to show how Marioplan is meant to work. They are illustrations, not a working service, and nothing in them is about you or your coverage.",
      "Features described on the Site, including integrations with AI assistants, may change, be delayed or never be released.",
    ],
  },
  {
    title: "Not medical, legal or insurance advice",
    body: [
      "Marioplan helps people find, organize and explain evidence from their records and the coverage rules that apply. It does not provide medical, legal, insurance or financial advice, and it does not replace your doctor, pharmacist, plan or an attorney. Always talk with your care team before making decisions about your treatment, and check deadlines and requirements with your plan.",
      "Marioplan cannot promise any outcome. A coverage request, exception or appeal may be denied, and approval is never guaranteed.",
    ],
  },
  {
    title: "No affiliation with Medicare",
    body: [
      "Marioplan is an independent product. It is not affiliated with, endorsed by or acting on behalf of Medicare, the Centers for Medicare & Medicaid Services, any government agency, any health or drug plan, or any drug manufacturer.",
    ],
  },
  {
    title: "The early access waitlist",
    body: [
      "If you join the waitlist, you give us your email address and, if you choose, the role that best describes you. We use this only to contact you about Marioplan, including when early access opens. Joining the waitlist does not guarantee access, and you can ask to be removed at any time.",
      "Please do not send us health information, records or details about a case through the waitlist or the demo.",
    ],
  },
  {
    title: "Acceptable use",
    body: [
      "You agree not to misuse the Site. That includes trying to break, overload or gain unauthorized access to it, collecting data from it by automated means, submitting false or someone else’s information, or using it for anything unlawful.",
    ],
  },
  {
    title: "Our content",
    body: [
      "The Site, including its text, design, graphics, logos and software, belongs to Marioplan or its licensors and is protected by intellectual property laws. You may view and share links to the Site for personal, non-commercial use. You may not copy, modify or redistribute it without our permission. Names of other companies and products shown on the Site belong to their owners.",
    ],
  },
  {
    title: "Third-party links and services",
    body: [
      "The Site may link to or rely on services run by others, such as hosting, fonts and the waitlist database. We are not responsible for their content or practices, and your use of them may be subject to their own terms.",
    ],
  },
  {
    title: "Disclaimers",
    body: [
      "The Site is provided “as is” and “as available”. To the fullest extent the law allows, we make no warranties of any kind, express or implied, including warranties of accuracy, merchantability, fitness for a particular purpose and non-infringement. We do not promise that the Site will be uninterrupted, error-free or secure.",
    ],
  },
  {
    title: "Limitation of liability",
    body: [
      "To the fullest extent the law allows, Marioplan and the people who build it will not be liable for any indirect, incidental, special, consequential or punitive damages, or for any loss of data, coverage, benefits or profits, arising from your use of the Site or reliance on anything in it. Some places do not allow these limits, so they may not all apply to you.",
    ],
  },
  {
    title: "Changes to these terms",
    body: [
      "We may update these terms as Marioplan develops. When we do, we will change the date at the top of this page. If you keep using the Site after an update, you accept the new terms.",
    ],
  },
];

function TermsPage() {
  return (
    <div className="min-h-screen font-care">
      <TopBar />
      <main className="mx-auto max-w-6xl px-6">
        <article className="max-w-3xl pt-14 pb-16 lg:pt-20">
          <h1 className="text-[2.2rem] sm:text-[3.1rem] font-normal leading-[1.14] tracking-[-0.015em]">Terms and conditions</h1>
          <p className="mt-4 text-sm text-muted-foreground">Last updated {LAST_UPDATED}</p>
          {SECTIONS.map((section) => (
            <section key={section.title} className="mt-10">
              <h2 className="text-xl font-medium tracking-[-0.01em]">{section.title}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-muted-foreground leading-relaxed">{paragraph}</p>
              ))}
            </section>
          ))}
          {CONTACT_EMAIL && (
            <section className="mt-10">
              <h2 className="text-xl font-medium tracking-[-0.01em]">Contact</h2>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                Questions about these terms? Email us at{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-2 hover:text-foreground">{CONTACT_EMAIL}</a>.
              </p>
            </section>
          )}
        </article>
        <SiteFooter />
      </main>
    </div>
  );
}
