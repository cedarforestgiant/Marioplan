import { useEffect, useRef } from "react";

const BASE = "https://media.base44.com/files/public/6b1496c3c636faf3cc49156a/";
const CLIPS = {
  pitch: "cdd5b9a43efede5bec311bd263ac1b44_speech.mp3",
  case1: "da623c5bfd24bbaef80bf93cd0fff8c1_speech.mp3",
  case1Flow: "d2c5ca2efc7ce9234383598c9542b2b4_speech.mp3",
  case2: "cede0fb9ff952093a1927eaa104c6dfd_speech.mp3",
  case2Flow: "62d0082a6786eba98ec8f67bc2eb11b8_speech.mp3",
  assistants: "946c353857ffa24d7b5bedd92cc457b4_speech.mp3",
  closing: "0a62f2a8b17cb00fc97af47f1997f241_speech.mp3",
};

// Clips started at each walkthrough scene. They play back to back and keep going into the next scenes.
const NARRATION = [
  ["pitch"],
  ["case1", "case1Flow"],
  [],
  ["case2", "case2Flow"],
  [],
  ["assistants"],
  [],
  ["closing"],
];

// afterSpeech(fn) runs fn once every queued clip has finished.
export default function useNarration(scene) {
  const audio = useRef(null);
  const queue = useRef([]);
  const waiting = useRef(null);

  const playNext = () => {
    const name = queue.current.shift();
    if (!name) {
      audio.current = null;
      const fn = waiting.current;
      waiting.current = null;
      return fn?.();
    }
    const a = new Audio(BASE + CLIPS[name]);
    audio.current = a;
    a.onended = playNext;
    a.play().catch(playNext);
  };

  useEffect(() => {
    if (scene < 0) {
      audio.current?.pause();
      audio.current = null;
      queue.current = [];
      waiting.current = null;
      return;
    }
    const clips = NARRATION[scene] || [];
    if (!clips.length) return;
    queue.current.push(...clips);
    if (!audio.current) playNext();
  }, [scene]);

  const afterSpeech = (fn) => {
    if (audio.current) waiting.current = fn;
    else fn();
  };
  return { afterSpeech };
}