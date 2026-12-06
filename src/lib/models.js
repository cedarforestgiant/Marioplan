// Simulated AI models for the demo picker.
export const MODELS = [
  { id: "astro", name: "Astro", desc: "Default. Fast and general-purpose", color: "text-rose-500" },
  { id: "opos", name: "Opos", desc: "Deep reasoning for complex questions", color: "text-violet-600" },
  { id: "ablit", name: "Ablit", desc: "Built for medical and insurance documents", color: "text-emerald-600" },
];

export const modelById = (id) => MODELS.find((m) => m.id === id);