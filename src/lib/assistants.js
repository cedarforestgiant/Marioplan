// Muse is shown in the demo video; none are connected yet. All are listed on /assistants for feedback.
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