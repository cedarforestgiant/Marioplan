// Second scripted case. Astro declines; switching to Ablit continues the flow.
import { EPO_CASE, EPO_CRITERIA, EPO_SOURCES, EPO_NEW_SOURCE_IDS } from "@/lib/epoData";
import { modelById } from "@/lib/models";

const data = { criteria: EPO_CRITERIA, sources: EPO_SOURCES };

const refusal = (modelId) => ({
  by: modelId,
  text: "I'm not able to continue with this one.",
  card: "refusal",
  cardProps: {
    modelId,
    reason: `${modelById(modelId).name}'s usage policy doesn't cover building arguments to contest coverage decisions for erythropoiesis-stimulating agents, which carry a boxed safety warning. Try a different model.`,
  },
});
const REFUSAL_THINKING = ["Reading denial letter", "Checking request against usage policy"];

export const EPO_INTRO =
  "This is your dad's second request: Mircera (epoetin beta) for anemia from his kidney disease. Share the denial letter to get started.";

export const EPO_TURNS = [
  {
    reply: "Here's the denial for Dad's Mircera request. Tell me how to overcome the rejection.",
    attachments: [`PacificCrest_Denial_${EPO_CASE.denialRef}.pdf`],
    thinking: REFUSAL_THINKING,
    assistant: [refusal("astro")],
    update: { model: "Astro declined the request" },
  },
  {
    // Sent with any other model, this turn repeats the refusal from that model instead of advancing.
    needsModel: "ablit",
    refuse: (modelId) => ({ reply: "Try again", thinking: REFUSAL_THINKING, assistant: [refusal(modelId)] }),
    reply: "Try again",
    thinking: [
      "Reading denial letter",
      "Identifying the insurer's stated reason",
      "Loading the plan's step therapy criteria for Mircera",
      "Checking connected records against each criterion",
    ],
    assistant: [
      { by: "ablit", text: "I can help with this. Pacific Crest denied Mircera for one reason, a step therapy rule:", card: "objection", cardProps: { kase: EPO_CASE } },
      { text: "Checked against what's in his UCSF MyChart records, 1 of 3 criteria is met.", card: "criteria", cardProps: data },
      { text: "Does he have records from before he moved, showing a trial of Retacrit or another epoetin alfa?" },
    ],
    update: { status: "2 criteria undocumented", model: "Switched to Ablit", objection: true, criteria: 1 },
  },
  {
    reply: "Yes, his nephrologist in Chile tried epoetin alfa first.",
    attachments: EPO_NEW_SOURCE_IDS.map((id) => EPO_SOURCES[id].file),
    thinking: ["Reading Dr. Herrera nephrology notes", "Reading Clínica Santa María hemoglobin trend", "Matching records against the 2 open criteria"],
    assistant: [
      {
        by: "ablit",
        text: "Neither report was in the original request. Together they document a 4-month epoetin alfa trial with poor response, which is what the step therapy rule asks for. Tap a report to see the passage:",
        card: "criteria",
        cardProps: { ...data, after: true },
      },
      { text: "All 3 criteria are now documented. Would you like a brief for Dr. Cho and Priya Nair?" },
    ],
    update: { status: "All criteria documented", sources: true, criteria: 3 },
  },
  {
    reply: "Yes, generate the brief.",
    thinking: ["Organizing evidence by criterion", "Drafting care team brief"],
    assistant: [
      { by: "ablit", text: "Here's the brief. Dr. Cho and Priya decide what to use in their own appeal letters.", card: "brief", cardProps: { kase: EPO_CASE, ...data } },
    ],
    update: { status: "Brief ready", brief: "Ready to send" },
  },
];