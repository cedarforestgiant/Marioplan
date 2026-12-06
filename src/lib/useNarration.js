import { useEffect, useRef } from "react";

const BASE = "https://media.base44.com/files/public/6b1496c3c636faf3cc49156a/";

// Narration clip per walkthrough scene index (null = no voice over that scene).
export const NARRATION = [
  "cdd5b9a43efede5bec311bd263ac1b44_speech.mp3",
  "da623c5bfd24bbaef80bf93cd0fff8c1_speech.mp3",
  "d2c5ca2efc7ce9234383598c9542b2b4_speech.mp3",
  "cede0fb9ff952093a1927eaa104c6dfd_speech.mp3",
  "62d0082a6786eba98ec8f67bc2eb11b8_speech.mp3",
  "946c353857ffa24d7b5bedd92cc457b4_speech.mp3",
  null,
  "13ba6340296aef0d8880e47a504c06b4_speech.mp3",
].map((f) => f && BASE + f);

// Plays the clip for the current scene. afterSpeech(fn) runs fn once the clip has finished.
export default function useNarration(scene) {
  const audio = useRef(null);

  useEffect(() => {
    if (scene < 0) return void audio.current?.pause();
    const src = NARRATION[scene];
    if (!src) return;
    const a = new Audio(src);
    audio.current = a;
    a.play().catch(() => {});
  }, [scene]);

  const afterSpeech = (fn) => {
    const a = audio.current;
    if (a && !a.paused && !a.ended) a.onended = fn;
    else fn();
  };
  return { afterSpeech };
}