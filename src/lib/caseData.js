// Demo case content. Simulated sample data based on a real case; details simplified.
export const CASE = {
  patient: "My dad",
  medication: "Promacta (eltrombopag olamine)",
  tier: "Tier 5 · Specialty · Non-preferred",
  insurerQuote:
    "The submitted appeal does not demonstrate why the requested medication is preferred over formulary alternatives.",
};

export const CONNECTIONS = ["MyChart · UCSF", "MyChart · John Muir"];

export const RECORDS = [
  {
    id: "A",
    title: "Hematology clinic notes",
    origin: "Treating hematologist, abroad",
    years: "Jan–Apr 2026",
    excerpt:
      "Feb 2026: prednisone 1 mg/kg, platelets 64 at week 2. Mar: relapse to 22 after taper. IVIG 1 g/kg ×2, response ~10 days. Apr: start eltrombopag olamine (Revolade) 50 mg daily.",
  },
  {
    id: "B",
    title: "Treatment summary letter",
    origin: "Treating hematologist, abroad",
    years: "Sep 2026",
    excerpt:
      "Eltrombopag olamine is the preferred agent given failed first-line therapy and a stable response. Recommend continuation without change of formulation or agent.",
  },
  {
    id: "C",
    title: "Lab trend report",
    origin: "Hospital lab, abroad",
    years: "Jan–Sep 2026",
    excerpt: "Baseline platelets 18×10⁹/L (Jan 2026). On eltrombopag: 85–130×10⁹/L across 6 visits.",
  },
];

// Plan prior authorization criteria (simulated), before and after adding outside records.
export const CRITERIA = [
  {
    label: "Diagnosis of persistent or chronic ITP (≥ 3 months)",
    before: { met: true, note: "Persistent ITP documented at ED visit and hematology consult", sources: CONNECTIONS },
  },
  {
    label: "Prescribed by or in consultation with a hematologist",
    before: { met: true, note: "Prescriber: UCSF Hematology", sources: ["MyChart · UCSF"] },
  },
  {
    label: "Baseline platelets < 30×10⁹/L, or increased bleeding risk",
    before: { met: false, note: "Connected records only show on-treatment counts (95–130×10⁹/L)" },
    after: { note: "Baseline 18×10⁹/L at diagnosis, Jan 2026", sources: ["C"] },
  },
  {
    label: "Insufficient response or intolerance to corticosteroids or IVIG",
    before: { met: false, note: "No prior therapy documented" },
    after: {
      note: "Prednisone 1 mg/kg (Feb 2026): rose to 64, relapsed to 22 within 3 weeks of taper. IVIG 1 g/kg ×2 (Mar 2026): response lasted ~10 days.",
      sources: ["A"],
    },
  },
  {
    label: "Formulary exception: medical reason preferred alternatives (Alvaiz, Doptelet) are not appropriate",
    before: { met: false, note: "Not addressed. This is the insurer's stated reason for denial." },
    after: {
      note: "Stable at 85–130×10⁹/L on eltrombopag olamine since Apr 2026. Treating hematologist advises against switching to Alvaiz (different formulation, requires re-titration) or Doptelet (different agent) while response is stable.",
      sources: ["B", "C"],
    },
  },
];

export const SAFETY =
  "Marioplan finds, organizes, and explains source-based evidence. Clinicians decide what is accurate and appropriate to include. Insurers make the coverage decision — no approval is guaranteed.";