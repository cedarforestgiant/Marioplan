// Scripted, replayable case. AI replies are simulated for the demo.
export const INTRO =
  "Hi, I'm Marioplan. When a medication is denied, I help you find the evidence that could strengthen the next request, wherever it lives. Start by sharing the denial letter.";

export const TURNS = [
  {
    reply: "Here's the denial for my dad's Promacta appeal.",
    attachments: ["Appeal denial letter.pdf"],
    thinking: ["Reading denial letter", "Identifying the insurer's stated reason"],
    assistant:
      "This was the first appeal, written by his specialty pharmacist. The insurer gave one specific reason, which tells us exactly what the next appeal has to answer:",
    card: "objection",
    update: { status: "Denied · reason identified", objection: true },
  },
  {
    reply: "What could answer that? The request already has his U.S. records.",
    thinking: ["Comparing the objection with submitted materials"],
    assistant:
      "The submitted request focused on his current U.S. care. \"Why is this drug preferred\" usually depends on treatment history: what was tried before, how it went, and why a doctor chose this medication. Does he have records from earlier care, anywhere in the world?",
  },
  {
    reply: "Yes, years of records from his hematologist abroad.",
    attachments: ["Clinic notes.pdf", "Treatment summary.pdf", "Lab trends.pdf"],
    thinking: [
      "Reading Clinic notes (Record A)",
      "Reading Treatment summary (Record B)",
      "Reading Lab trends (Record C)",
      "Matching findings to the insurer's objection",
    ],
    assistant:
      "These records speak directly to the insurer's question, and none of them were in the original request. Here are the key points. Tap a source to see where each one comes from:",
    card: "evidence",
    update: { status: "Evidence found", sources: true, evidence: true },
  },
  {
    reply: "Can you prepare this for his doctor and pharmacist?",
    thinking: ["Organizing evidence for clinician review", "Drafting care team brief"],
    assistant:
      "Here's a brief for his care team with the objection, the supporting points, and their sources. They decide what to use in their own appeal letters.",
    card: "brief",
    update: { status: "Brief shared with care team", brief: true },
  },
  {
    divider: "Two weeks later",
    reply: "Update: the appeal was approved!",
    thinking: ["Updating case"],
    assistant:
      "That's wonderful news. His doctor and pharmacist made the case in their own letters, using evidence that was in his records all along. I've marked the case approved.",
    card: "outcome",
    update: { status: "Approved", outcome: true },
  },
];