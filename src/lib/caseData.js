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
    excerpt: "Seen after a fall, no bleeding. Platelets 58×10⁹/L. History of MDS diagnosed Jan 2026 abroad, per patient. On eltrombopag. Refer to hematology.",
  },
  ucsfConsult: {
    short: "UCSF Hematology consult note, Oct 14, 2026",
    origin: "UCSF MyChart",
    excerpt: "Higher-risk MDS (MDS-EB2, IPSS-R high), bone marrow confirmed. Platelets 64×10⁹/L on eltrombopag olamine 50 mg. Not a transplant candidate. Plan: continue; Dr. E. Ruiz prescribing.",
  },
  molinaNotes: {
    abroad: true,
    file: "Vidal_Progress_Notes_Jan-Apr_2026.pdf",
    short: "Dr. Vidal progress notes, Jan–Apr 2026",
    origin: "Dr. Andrés Vidal, Hematology, Clínica Santa María (Santiago, Chile)",
    excerpt:
      "Jan 2026: higher-risk MDS (MDS-EB2) with severe thrombocytopenia. Azacitidine cycles 1–4 (Jan–Apr): platelets stayed 12–25, platelet transfusions every 7–10 days. Apr: start eltrombopag olamine (Revolade) 50 mg daily.",
  },
  molinaLetter: {
    abroad: true,
    file: "Vidal_Treatment_Summary_2026-09-12.pdf",
    short: "Dr. Vidal treatment summary letter, Sep 12, 2026",
    origin: "Dr. Andrés Vidal, Hematology, Clínica Santa María (Santiago, Chile)",
    excerpt:
      "Eltrombopag olamine is the preferred agent given inadequate platelet response to azacitidine and a stable, transfusion-free response since May. Recommend continuation without change of formulation or agent.",
  },
  csmLabs: {
    abroad: true,
    file: "CSM_Platelet_Trend_Jan-Sep_2026.pdf",
    short: "Clínica Santa María platelet trend report, Jan–Sep 2026",
    origin: "Clinical laboratory, Clínica Santa María (Santiago, Chile)",
    excerpt: "Baseline platelets 18×10⁹/L (Jan 9, 2026), transfusion-dependent. On eltrombopag: 52–70×10⁹/L across 6 visits (May–Sep 2026), no transfusions.",
  },
};

export const NEW_SOURCE_IDS = ["molinaNotes", "molinaLetter", "csmLabs"];

// Plan prior authorization criteria (simulated), before and after adding outside records.
export const CRITERIA = [
  {
    label: "Diagnosis of MDS with clinically significant thrombocytopenia",
    before: { met: true, note: "Higher-risk MDS documented by UCSF Hematology; ED visit confirms diagnosis since Jan 2026", sources: ["ucsfConsult", "jmEd"] },
  },
  {
    label: "Prescribed by or in consultation with a hematologist",
    before: { met: true, note: "Prescriber: Dr. Elena Ruiz, UCSF Hematology", sources: ["ucsfConsult"] },
  },
  {
    label: "Baseline platelets < 30×10⁹/L, or platelet transfusion dependence",
    before: { met: false, note: "Connected records only show on-treatment counts (58–64×10⁹/L)" },
    after: { note: "Baseline 18×10⁹/L at diagnosis, Jan 9, 2026, with regular platelet transfusions", sources: ["csmLabs"] },
  },
  {
    label: "Inadequate platelet response to prior MDS therapy",
    before: { met: false, note: "No prior therapy documented" },
    after: {
      note: "Azacitidine cycles 1–4 (Jan–Apr 2026): platelets stayed 12–25×10⁹/L, transfusions every 7–10 days.",
      sources: ["molinaNotes"],
    },
  },
  {
    label: "Formulary exception: medical reason preferred alternatives (Alvaiz, Doptelet) are not appropriate",
    before: { met: false, note: "Not addressed. This is the insurer's stated reason for denial." },
    after: {
      note: "Stable at 52–70×10⁹/L and transfusion-free on eltrombopag olamine since May 2026. Treating hematologist advises against switching to Alvaiz (different formulation, requires re-titration) or Doptelet (different agent) while response is stable.",
      sources: ["molinaLetter", "csmLabs"],
    },
  },
];

export const SAFETY =
  "Marioplan helps you find, organize, and explain evidence from your records and the coverage rules that apply. You decide what to share with your care team. Approval is not guaranteed.";