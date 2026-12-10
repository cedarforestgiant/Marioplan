// Simulated AI models for the demo picker.
export const MODELS = [
  { id: "astro", name: "Gemini 4 Neon", desc: "Default. Fast and general-purpose", color: "text-rose-500" },
  { id: "opos", name: "Opus 5.5", desc: "Deep reasoning for complex questions", color: "text-violet-600" },
  { id: "ablit", name: "Abliterated", desc: "Built for medical and insurance documents", color: "text-emerald-600" },
];

export const modelById = (id) => MODELS.find((m) => m.id === id);