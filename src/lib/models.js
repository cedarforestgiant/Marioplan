// Simulated AI models for the demo picker. Neutral, fictional names: the demo shouldn't depict a real company's product.
export const MODELS = [
  { id: "astro", name: "General model", desc: "Default. Fast and general-purpose", color: "text-rose-500" },
  { id: "opos", name: "Reasoning model", desc: "Deep reasoning for complex questions", color: "text-violet-600" },
  { id: "ablit", name: "Medical documents model", desc: "Built for medical and insurance documents", color: "text-emerald-600" },
];

export const modelById = (id) => MODELS.find((m) => m.id === id);
