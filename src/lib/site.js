// Site-wide constants for links, contact and metadata.

// The public address of the site. Used for canonical links and link previews, which need absolute URLs.
export const SITE_URL = "https://marioplan.com";

// The company that operates Marioplan. Named in the terms, the privacy policy and the footer.
export const LEGAL_ENTITY = "Satere Labs LLC";

// Where visitors reach us. Shown in the footer, the terms and the privacy policy.
export const CONTACT_EMAIL = "hello@marioplan.com";

// The privacy policy's "Last updated" date (YYYY-MM-DD). Change it whenever the policy's text changes: each
// waitlist signup records it as consent_version, so you can tell which version of the policy a person saw.
export const PRIVACY_VERSION = "2026-12-19";

// A file in public/, served from the site's base path (BASE in vite.pages.config.js).
export const asset = (file) => `${import.meta.env.BASE_URL}${file}`;

// Per-page <head> tags: title, description, canonical URL and link preview (Open Graph, Twitter/X).
export function pageHead({ title, description, path }) {
  const url = `${SITE_URL}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
