// Second simulated case: epoetin beta (Mircera). All names, dates and documents are simulated.
import { CASE } from "@/lib/caseData";

export const EPO_CASE = {
  medication: "Mircera (methoxy polyethylene glycol-epoetin beta)",
  tier: "Tier 5 specialty, non-preferred",
  insurer: CASE.insurer,
  denialRef: "PCH-2026-120391",
  denialDate: "Nov 30, 2026",
  appealDeadline: "Jan 29, 2027",
  insurerQuote:
    "Step therapy requirement not met. The member must have a documented trial of a preferred erythropoiesis-stimulating agent (Retacrit) before Mircera can be covered.",
  question: "Has he already tried Retacrit or another epoetin alfa, and how did he respond?",
  objectionShort: "Step therapy: no documented trial of Retacrit (epoetin alfa-epbx).",
  doctor: "Dr. Kevin Cho, Nephrology, UCSF Health",
  pharmacist: CASE.pharmacist,
  reviewNote: "the 2 attached Clínica Santa María nephrology reports",
  appealType: "first-level appeal / step therapy exception request",
};

export const EPO_SOURCES = {
  ucsfNephro: {
    short: "UCSF Nephrology note, Nov 12, 2026",
    origin: "UCSF MyChart",
    excerpt: "CKD stage 4, eGFR 22. Anemia of CKD, Hb 9.1 g/dL. Plan: request Mircera monthly; previously treated with an ESA abroad.",
  },
  herreraNotes: {
    abroad: true,
    file: "Herrera_Nephrology_Notes_2025-2026.pdf",
    short: "Dr. Herrera nephrology notes, Jan 2025–Aug 2026",
    origin: "Dr. Sofía Herrera, Nephrology, Clínica Santa María (Santiago, Chile)",
    excerpt:
      "Jan–Apr 2025: epoetin alfa 10,000 IU weekly, Hb 8.6 to 8.9 g/dL despite dose increase and replete iron. May 2025: switched to methoxy polyethylene glycol-epoetin beta (Mircera) monthly.",
  },
  csmHb: {
    abroad: true,
    file: "CSM_Hemoglobin_Trend_2025-2026.pdf",
    short: "Clínica Santa María hemoglobin trend, 2025–2026",
    origin: "Clinical laboratory, Clínica Santa María (Santiago, Chile)",
    excerpt: "On epoetin alfa (Jan–Apr 2025): Hb 8.4–8.9 g/dL. On Mircera (Jun 2025–Aug 2026): Hb 10.6–11.4 g/dL across 14 draws. Ferritin 410 ng/mL, TSAT 28%.",
  },
};

export const EPO_NEW_SOURCE_IDS = ["herreraNotes", "csmHb"];

export const EPO_CRITERIA = [
  {
    label: "Anemia of chronic kidney disease with hemoglobin < 10 g/dL",
    before: { met: true, note: "CKD stage 4 with Hb 9.1 g/dL, documented by UCSF Nephrology", sources: ["ucsfNephro"] },
  },
  {
    label: "Adequate iron stores (ferritin ≥ 100 ng/mL, TSAT ≥ 20%)",
    before: { met: false, note: "No recent iron studies in connected records" },
    after: { note: "Ferritin 410 ng/mL, TSAT 28%", sources: ["csmHb"] },
  },
  {
    label: "Step therapy: trial and failure of a preferred ESA (Retacrit / epoetin alfa)",
    before: { met: false, note: "No prior ESA therapy documented. This is the insurer's stated reason for denial." },
    after: {
      note: "4-month epoetin alfa trial (Jan–Apr 2025) with Hb stuck at 8.4–8.9 g/dL despite dose increase. Stable at 10.6–11.4 g/dL on Mircera since Jun 2025.",
      sources: ["herreraNotes", "csmHb"],
    },
  },
];