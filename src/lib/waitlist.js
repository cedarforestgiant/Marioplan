// Waitlist signups, written from the browser straight to Supabase's REST API.
//
// The site is a static build, so these two values are compiled into the public JavaScript. That is fine for the
// anon / publishable key only: Row Level Security on `public.waitlist` (supabase/waitlist.sql) lets it insert a
// signup and nothing else. Never put the service_role / secret key in a VITE_ variable.
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL?.replace(/\/+$/, "");
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const WAITLIST_ENABLED = Boolean(SUPABASE_URL && SUPABASE_KEY);

export const ROLES = [
  { value: "caregiver", label: "Family caregiver" },
  { value: "patient", label: "Patient" },
  { value: "clinician", label: "Doctor or clinician" },
  { value: "pharmacist", label: "Pharmacist" },
  { value: "other", label: "Something else" },
];

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// Returns null when the input is fine, or a message to show next to the form.
export function validateSignup({ email, name }) {
  if (!email || email.length > 254 || !EMAIL.test(email)) return "Enter a valid email address.";
  if (name && name.length > 100) return "Name is too long.";
  return null;
}

export async function joinWaitlist({ email, name, role }) {
  if (!WAITLIST_ENABLED) throw new Error("Waitlist is not configured.");
  const res = await fetch(`${SUPABASE_URL}/rest/v1/waitlist`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_KEY,
      "Content-Type": "application/json",
      // The anon role can't read the table back, so don't ask PostgREST to return the row.
      Prefer: "return=minimal",
    },
    body: JSON.stringify({ email: email.trim(), name: name?.trim() || null, role: role || null }),
  });
  if (res.ok) return;
  // Already on the list (unique email): treat as success, and don't reveal which addresses have signed up.
  if (res.status === 409) return;
  throw new Error(`Waitlist signup failed (${res.status}).`);
}
