// Demo case content. Illustrative placeholder material based on a real case; details simplified.
export const STEPS = [
  { n: 1, key: "denial", tab: "Denial", title: "A high-cost medication is denied — twice." },
  { n: 2, key: "gap", tab: "Evidence gap", title: "The insurer names the question the appeal must answer." },
  { n: 3, key: "source", tab: "Overlooked source", title: "The answer already existed — in records abroad." },
  { n: 4, key: "discovery", tab: "AI discovery", title: "Marioplan reads the records and surfaces what matters." },
  { n: 5, key: "handoff", tab: "Clinician handoff", title: "The care team writes the appeal — in their own words." },
  { n: 6, key: "outcome", tab: "Outcome", title: "The appeal is approved." },
];

export const CASE = {
  patient: "My dad",
  medication: "Promacta (eltrombopag)",
  tier: "Tier 5 · Specialty",
  insurerQuote:
    "The submitted appeal does not demonstrate why the requested medication is preferred over formulary alternatives.",
};

export const RECORDS = [
  {
    id: "A",
    title: "Hematology clinic notes",
    origin: "Treating physician, abroad",
    years: "Multi-year history",
    excerpt:
      "Patient previously trialed first-line therapy with inadequate and short-lived response; switched after documented relapse.",
  },
  {
    id: "B",
    title: "Treatment summary letter",
    origin: "Treating physician, abroad",
    years: "Physician rationale",
    excerpt:
      "Alternative agent discontinued due to intolerance. Eltrombopag selected as preferred option given prior course.",
  },
  {
    id: "C",
    title: "Lab trend report",
    origin: "Hospital lab, abroad",
    years: "Longitudinal results",
    excerpt:
      "Sustained, stable response observed after initiation of eltrombopag, maintained across follow-up visits.",
  },
];

export const POINTS = [
  {
    label: "Prior alternatives were tried",
    text: "First-line therapy was already trialed, with an inadequate and short-lived response.",
    source: "A",
  },
  {
    label: "An alternative was not tolerated",
    text: "Another agent was discontinued because of documented intolerance.",
    source: "B",
  },
  {
    label: "The treating doctor's rationale",
    text: "The original physician explicitly selected this medication as the preferred option given the prior course.",
    source: "B",
  },
  {
    label: "Documented stable response",
    text: "Lab trends show a sustained, stable response after starting this medication.",
    source: "C",
  },
];

export const SAFETY =
  "Marioplan finds, organizes, and explains source-based evidence. Clinicians decide what is accurate and appropriate to include. Insurers make the coverage decision — no approval is guaranteed.";