// Simulated walkthrough: a personal assistant ("Muse") calling Marioplan as a tool.
export const MUSE_FRAMES = [
  { who: "user", text: "Muse, where are we with Dad's Mircera appeal?" },
  { who: "tool", tool: "marioplan.get_case_status", args: "case: Mircera (epoetin beta)" },
  { who: "result", title: "Brief ready to send", lines: ["3 of 3 plan criteria documented", "Appeal due Jan 29, 2027", "Care team: Dr. Kevin Cho, Priya Nair, PharmD"] },
  { who: "muse", text: "Marioplan says the brief is ready and all 3 criteria are documented. The appeal is due January 29." },
  { who: "user", text: "Add the lab results Dr. Herrera emailed me, then send the brief to Dr. Cho.", attachment: "Herrera_Labs_Nov_2026.pdf" },
  { who: "tool", tool: "marioplan.add_records", args: "1 file from email" },
  { who: "result", title: "1 new record matched", lines: ["Iron studies, Nov 2026: ferritin 395 ng/mL", "Supports criterion 2 (adequate iron stores)"] },
  { who: "tool", tool: "marioplan.share_brief", args: "to: Dr. Kevin Cho, UCSF Nephrology" },
  { who: "muse", text: "Done. The new labs are in the case file and the updated brief is on its way to Dr. Cho. I'll let you know when Marioplan sees a decision." },
];

export const CONNECT_STEPS = [
  { t: "Connect once", d: "In Muse, add Marioplan as a connected app and sign in with your Marioplan account." },
  { t: "Approve access", d: "Choose what Muse may do: read case status, add records, or share briefs with your care team." },
  { t: "Just ask", d: "Muse calls Marioplan when your question is about a coverage request, and shows you what it did." },
];