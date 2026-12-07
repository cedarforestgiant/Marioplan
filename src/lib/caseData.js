// Demo case content. All names, dates, values and documents are simulated.
export const CASE = {
  patient: "My dad",
  medication: "Promacta (eltrombopag olamine)",
  tier: "Tier 5 specialty, non-preferred",
  insurer: "Pacific Crest Health Plan",
  denialRef: "PCH-2026-114872",
  denialDate: "Nov 18, 2026",
  appealDeadline: "Jan 17, 2027",
  insurerQuote:
    "The submitted appeal does not demonstrate why the requested medication is preferred over formulary alternatives.",
  doctor: "Dr. Elena Ruiz, Hematology, UCSF Health",
  pharmacist: "Priya Nair, PharmD, UCSF Specialty Pharmacy",
  objectionShort: "Not shown to be preferred over formulary alternatives (Alvaiz, Doptelet).",
  reviewNote: "the 3 attached Clínica Santa María reports",
  appealType: "Level 2 appeal / formulary exception request",
};

export const CONNECTIONS = ["UCSF MyChart", "John Muir MyChart"];

// Every document Marioplan can cite. `abroad` = not part of the original request.
export const SOURCES = {
  jmEd: {
    short: "John Muir ED discharge summary, Oct 2, 2026",
    origin: "John Muir MyChart",
    excerpt: "Isolated thrombocytopenia, history of ITP diagnosed Jan 2026 per patient. On eltrombopag. Refer to hematology.",
  },
  ucsfConsult: {
    short: "UCSF Hematology consult note, Oct 14, 2026",
    origin: "UCSF MyChart",
    excerpt: "Persistent ITP (> 3 months). Platelets 112×10⁹/L on eltrombopag olamine 50 mg. Plan: continue; Dr. E. Ruiz prescribing.",
  },
  molinaNotes: {
    abroad: true,
    file: "Molina_Progress_Notes_Jan-Apr_2026.pdf",
    short: "Dr. Molina progress notes, Jan–Apr 2026",
    origin: "Dr. Andrés Molina, Hematology, Clínica Santa María (Santiago, Chile)",
    excerpt:
      "Feb 2026: prednisone 1 mg/kg, platelets 64 at week 2. Mar: relapse to 22 after taper. IVIG 1 g/kg ×2, response ~10 days. Apr: start eltrombopag olamine (Revolade) 50 mg daily.",
  },
  molinaLetter: {
    abroad: true,
    file: "Molina_Treatment_Summary_2026-09-12.pdf",
    short: "Dr. Molina treatment summary letter, Sep 12, 2026",
    origin: "Dr. Andrés Molina, Hematology, Clínica Santa María (Santiago, Chile)",
    excerpt:
      "Eltrombopag olamine is the preferred agent given failed first-line therapy and a stable response. Recommend continuation without change of formulation or agent.",
  },
  csmLabs: {
    abroad: true,
    file: "CSM_Platelet_Trend_Jan-Sep_2026.pdf",
    short: "Clínica Santa María platelet trend report, Jan–Sep 2026",
    origin: "Clinical laboratory, Clínica Santa María (Santiago, Chile)",
    excerpt: "Baseline platelets 18×10⁹/L (Jan 9, 2026). On eltrombopag: 85–130×10⁹/L across 6 visits (May–Sep 2026).",
  },
};

export const NEW_SOURCE_IDS = ["molinaNotes", "molinaLetter", "csmLabs"];

// Plan prior authorization criteria (simulated), before and after adding outside records.
export const CRITERIA = [
  {
    label: "Diagnosis of persistent or chronic ITP (≥ 3 months)",
    before: { met: true, note: "Persistent ITP documented by UCSF Hematology; ED visit confirms diagnosis since Jan 2026", sources: ["ucsfConsult", "jmEd"] },
  },
  {
    label: "Prescribed by or in consultation with a hematologist",
    before: { met: true, note: "Prescriber: Dr. Elena Ruiz, UCSF Hematology", sources: ["ucsfConsult"] },
  },
  {
    label: "Baseline platelets < 30×10⁹/L, or increased bleeding risk",
    before: { met: false, note: "Connected records only show on-treatment counts (95–130×10⁹/L)" },
    after: { note: "Baseline 18×10⁹/L at diagnosis, Jan 9, 2026", sources: ["csmLabs"] },
  },
  {
    label: "Insufficient response or intolerance to corticosteroids or IVIG",
    before: { met: false, note: "No prior therapy documented" },
    after: {
      note: "Prednisone 1 mg/kg (Feb 2026): rose to 64, relapsed to 22 within 3 weeks of taper. IVIG 1 g/kg ×2 (Mar 2026): response lasted ~10 days.",
      sources: ["molinaNotes"],
    },
  },
  {
    label: "Formulary exception: medical reason preferred alternatives (Alvaiz, Doptelet) are not appropriate",
    before: { met: false, note: "Not addressed. This is the insurer's stated reason for denial." },
    after: {
      note: "Stable at 85–130×10⁹/L on eltrombopag olamine since Apr 2026. Treating hematologist advises against switching to Alvaiz (different formulation, requires re-titration) or Doptelet (different agent) while response is stable.",
      sources: ["molinaLetter", "csmLabs"],
    },
  },
];

export const SAFETY =
  "Marioplan finds, organizes, and explains evidence from your records and the coverage rules that apply. You decide what to share with your care team, your doctors decide what goes into the appeal, and your insurer makes the coverage decision. Approval is not guaranteed.";