// How a visitor found the site, saved with their waitlist signup (see joinWaitlist in src/lib/waitlist.js).
//
// Recorded once per browser tab session, on the first page the visitor lands on: that page, the site that linked
// to it (its host name only, e.g. "www.google.com") and any utm_* campaign tags in the link. Kept in
// sessionStorage, so it survives moving between pages and is gone when the tab closes. No cookies, nothing
// sent anywhere until the visitor joins the waitlist. Browser-only: call from effects and handlers, never in render.

const KEY = "marioplan:landing";
const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
const MAX = 200; // matches the column checks in supabase/waitlist.sql

const clip = (value) => (value ? String(value).slice(0, MAX) : null);

function externalReferrerHost() {
  try {
    if (!document.referrer) return null;
    const host = new URL(document.referrer).hostname;
    return host && host !== window.location.hostname ? host : null;
  } catch {
    return null;
  }
}

// Call once on each page load. Keeps the first landing of the session and ignores later pages.
export function recordLanding() {
  try {
    if (sessionStorage.getItem(KEY)) return;
    const params = new URLSearchParams(window.location.search);
    const landing = { landing_page: clip(window.location.pathname), referrer: clip(externalReferrerHost()) };
    for (const tag of UTM) landing[tag] = clip(params.get(tag));
    sessionStorage.setItem(KEY, JSON.stringify(landing));
  } catch {
    // Storage blocked (private mode, strict settings): the signup still works, just without a source.
  }
}

// The fields to send with a signup. Always includes the page the form was submitted on.
export function signupSource() {
  let landing = {};
  try {
    landing = JSON.parse(sessionStorage.getItem(KEY) || "{}") || {};
  } catch {
    // ignore
  }
  const source = { signup_page: clip(window.location.pathname), landing_page: null, referrer: null };
  for (const tag of UTM) source[tag] = null;
  for (const field of Object.keys(source)) if (field !== "signup_page" && landing[field]) source[field] = clip(landing[field]);
  return source;
}
