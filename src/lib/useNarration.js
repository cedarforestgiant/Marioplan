import { useEffect, useRef } from "react";

const BASE = "https://media.base44.com/files/public/6b1496c3c636faf3cc49156a/";
const CLIPS = {
  pitch: "c4f2f4c50f48359cc02d20905b0ce360_speech.mp3",
  case1: "5d9ace71d8408a66dce9916cc5bb8cbc_speech.mp3",
  case1Flow: "db3078e3d5435280d1a457c12d8c7827_speech.mp3",
  case2: "99819e542155600477c2a3a8f6b59776_speech.mp3",
  case2Flow: "1adaa9963c27caa12bec3e101a22c7c9_speech.mp3",
  assistants: "2d778026e779d54644a1af8b97e9a568_speech.mp3",
  closing: "4eb9e6757e9868d8a5988b60b28076dc_speech.mp3",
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