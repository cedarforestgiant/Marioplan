// Muse is live in the demo; the rest are candidates we're collecting feedback on.
export const ASSISTANTS = [
  { id: "muse", name: "Muse", live: true },
  { id: "grokbot", name: "Grokbot" },
  { id: "openclaw", name: "OpenClaw" },
  { id: "hermes", name: "Hermes" },
  { id: "claude", name: "Claude" },
  { id: "chatgpt", name: "ChatGPT" },
  { id: "gemini", name: "Gemini" },
];

export const getAssistant = (id) => ASSISTANTS.find((a) => a.id === id);