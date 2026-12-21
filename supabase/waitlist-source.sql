-- Marioplan waitlist: signup source and consent record. Run once in the Supabase dashboard, after waitlist.sql:
-- SQL Editor -> New query -> paste -> Run. Safe to run again.
--
-- Adds to each signup: the page it was submitted on, the first page of the visit, the site that linked there
-- (host name only), any utm_* campaign tags, and consent_version (the privacy policy's "Last updated" date,
-- PRIVACY_VERSION in src/lib/site.js). Existing rows keep these empty.

alter table public.waitlist
  add column if not exists signup_page     text check (char_length(signup_page) <= 200),
  add column if not exists landing_page    text check (char_length(landing_page) <= 200),
  add column if not exists referrer        text check (char_length(referrer) <= 200),
  add column if not exists utm_source      text check (char_length(utm_source) <= 200),
  add column if not exists utm_medium      text check (char_length(utm_medium) <= 200),
  add column if not exists utm_campaign    text check (char_length(utm_campaign) <= 200),
  add column if not exists utm_term        text check (char_length(utm_term) <= 200),
  add column if not exists utm_content     text check (char_length(utm_content) <= 200),
  add column if not exists consent_version text check (char_length(consent_version) <= 40);

-- Visitors may fill in the new columns too. Still insert only: they can't read, change or delete anything.
grant insert (signup_page, landing_page, referrer, utm_source, utm_medium, utm_campaign, utm_term, utm_content,
              consent_version)
  on table public.waitlist to anon, authenticated;

-- Make the API see the new columns right away.
notify pgrst, 'reload schema';
