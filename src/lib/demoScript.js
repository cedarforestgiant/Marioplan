// Scripted, deterministic case. AI replies are simulated for the demo.
import { CONNECTIONS } from "@/lib/caseData";

export const INTRO =
  "Hi, I'm Marioplan. When a medication is denied, I help you find the evidence that could strengthen the next request, wherever it lives. Start by sharing the denial letter.";

export const TURNS = [
  {
    reply: "Here's the denial for my dad's Promacta appeal.",
    attachments: ["Appeal denial letter.pdf"],
    thinking: [
      "Reading denial letter",
      "Identifying the insurer's stated reason",
      "Loading the plan's prior authorization criteria for Promacta",
      "Checking connected records against each criterion",
    ],
    assistant: [
      {
        text: "This was the first appeal, written by his specialty pharmacist. The insurer gave one specific reason, which tells us exactly what the next appeal has to answer:",
        card: "objection",
      },
      {
        text: "Here are the plan's prior authorization requirements for Promacta, checked against what's documented so far. 2 of 5 are met.",
        card: "criteriaBefore",
      },
      {
        text: "We have looked at your connected records:",
        chips: CONNECTIONS,
        after: "Are there any additional records to include?",
      },
    ],
    update: { status: "Denied · 3 criteria undocumented", objection: true, criteria: 2 },
  },
  {
    reply: "Yes, months of records from his hematologist abroad.",
    attachments: ["Clinic notes.pdf", "Treatment summary.pdf", "Lab trends.pdf"],
    thinking: [
      "Reading Clinic notes (Record A)",
      "Reading Treatment summary (Record B)",
      "Reading Lab trends (Record C)",
      "Matching records against the 3 open criteria",
    ],
    assistant: [
      {
        text: "None of these were in the original request. Matched against the plan's criteria, tap a source to see the exact passage:",
        card: "criteriaAfter",
      },
      {
        text: "All 5 criteria are now documented, including why Promacta is preferred over Alvaiz and Doptelet. Would you like me to generate a brief for his doctor and pharmacist?",
      },
    ],
    update: { status: "All criteria documented", sources: true, criteria: 5 },
  },
  {
    reply: "Yes, generate the brief.",
    thinking: ["Organizing evidence by criterion", "Drafting care team brief"],
    assistant: [
      {
        text: "Here's the brief. It lists each criterion, the supporting evidence and its source. His doctor and pharmacist decide what to use in their own letters.",
        card: "brief",
      },
      { text: "Let me know once it's been sent to his care team." },
    ],
    update: { status: "Brief ready", brief: "Ready to send" },
  },
  {
    reply: "Confirmed, sent to his doctor and pharmacist.",
    thinking: ["Updating case"],
    assistant: [
      { text: "Thanks. I've marked the brief as sent and will track the appeal. I'll let you know when the insurer decides." },
    ],
    update: { status: "Appeal in review", brief: "Sent to doctor & pharmacist" },
  },
  {
    divider: "Two weeks later",
    reply: "The appeal was approved!",
    thinking: ["Updating case"],
    assistant: [
      {
        text: "That's wonderful news. His doctor and pharmacist made the case in their own letters, using evidence that was in his records all along. I've marked the case approved.",
        card: "outcome",
      },
    ],
    update: { status: "Approved", outcome: true },
  },
];

export const FINAL_STATE = Object.assign({}, ...TURNS.map((t) => t.update));