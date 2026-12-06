import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import DemoChat from "@/components/demo/DemoChat";
import AssistantsLanding from "@/components/assistants/AssistantsLanding";
import TitleCard from "@/components/walkthrough/TitleCard";
import RecorderPanel from "@/components/walkthrough/RecorderPanel";
import useTabRecorder from "@/lib/useTabRecorder";
import useNarration from "@/lib/useNarration";

export const Route = createFileRoute("/walkthrough")({
  head: () => ({ meta: [{ title: "Walkthrough video | Marioplan" }] }),
  component: Walkthrough,
});

const SCENES = [
  { title: "Marioplan", sub: "AI care companion for accessing Tier 4 and Tier 5 medications", ms: 4000 },
  { eyebrow: "Case 1", title: "Promacta, denied", sub: "Finding the records abroad that answer the insurer's objection", ms: 3000, overlap: true },
  { caseId: "promacta" },
  { eyebrow: "Case 2", title: "Mircera, denied", sub: "When one AI model declines, switch to one built for medical documents", ms: 3000, overlap: true },
  { caseId: "epo" },
  { eyebrow: "Coming soon", title: "Ask your own assistant", sub: "Personal assistants like Muse can call Marioplan directly", ms: 3000, overlap: true },
  { assistants: true },
  { title: "Marioplan", sub: "Find the missing clinical evidence and expertise that could strengthen a coverage request or insurance appeal.", ms: 4500 },
];

function Walkthrough() {
  const recorder = useTabRecorder();
  const [scene, setScene] = useState(-1);
  const [error, setError] = useState(null);
  const { afterSpeech } = useNarration(scene);

  const advance = () => setScene((s) => {
    if (s + 1 < SCENES.length) return s + 1;
    recorder.stop();
    return -1;
  });
  // Case title cards move on right away and the narration continues over the product flow;
  // every other scene waits for the narration to finish.
  const next = () => (SCENES[scene]?.overlap ? advance() : afterSpeech(advance));
  const record = async () => {
    setError(null);
    recorder.reset();
    try {
      await recorder.prepare();
    } catch {
      setError("Recording didn't start. Allow screen sharing and choose this tab.");
      return;
    }
    // Show the title card first, then start recording so the panel isn't captured.
    setScene(0);
    setTimeout(recorder.begin, 600);
  };

  if (scene < 0) return <RecorderPanel url={recorder.url} error={error} onRecord={record} onPreview={() => setScene(0)} />;
  const s = SCENES[scene];
  if (s.caseId) return <DemoChat key={scene} caseId={s.caseId} autoplay onDone={next} />;
  if (s.assistants) return <AssistantsLanding key={scene} autoplay onDone={next} />;
  return <TitleCard key={scene} {...s} onDone={next} />;
}