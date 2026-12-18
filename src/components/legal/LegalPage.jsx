import TopBar from "@/components/TopBar";
import SiteFooter from "@/components/SiteFooter";
import { CONTACT_EMAIL } from "@/lib/site";

// Shared layout for the terms and the privacy policy. Each section is { title, body: [paragraph, …] };
// a paragraph may be a string or JSX.
export default function LegalPage({ title, lastUpdated, sections, contactLine }) {
  return (
    <div className="min-h-screen font-care">
      <TopBar />
      <main className="mx-auto max-w-6xl px-6">
        <article className="max-w-3xl pt-14 pb-16 lg:pt-20">
          <h1 className="text-[2.2rem] sm:text-[3.1rem] font-normal leading-[1.14] tracking-[-0.015em]">{title}</h1>
          <p className="mt-4 text-sm text-muted-foreground">Last updated {lastUpdated}</p>
          {sections.map((section) => (
            <section key={section.title} className="mt-10">
              <h2 className="text-xl font-medium tracking-[-0.01em]">{section.title}</h2>
              {section.body.map((paragraph, i) => (
                <p key={i} className="mt-3 text-muted-foreground leading-relaxed">{paragraph}</p>
              ))}
            </section>
          ))}
          <section className="mt-10">
            <h2 className="text-xl font-medium tracking-[-0.01em]">Contact</h2>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              {contactLine}{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-2 hover:text-foreground">{CONTACT_EMAIL}</a>.
            </p>
          </section>
        </article>
        <SiteFooter />
      </main>
    </div>
  );
}
