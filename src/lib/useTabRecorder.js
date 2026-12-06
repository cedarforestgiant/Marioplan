import { useRef, useState } from "react";

// Records the current browser tab to a WebM file (Chrome / Edge).
// prepare() asks for the tab (needs a click); begin() starts recording once the first scene is showing.
export default function useTabRecorder() {
  const rec = useRef(null);
  const [url, setUrl] = useState(null);

  const prepare = async () => {
    const stream = await navigator.mediaDevices.getDisplayMedia({
      video: { frameRate: 30, displaySurface: "browser" },
      audio: true,
      preferCurrentTab: true,
      selfBrowserSurface: "include",
    });
    const type = MediaRecorder.isTypeSupported("video/webm;codecs=vp9,opus") ? "video/webm;codecs=vp9,opus" : "video/webm";
    const chunks = [];
    const r = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 8_000_000 });
    r.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    r.onstop = () => {
      stream.getTracks().forEach((t) => t.stop());
      setUrl(URL.createObjectURL(new Blob(chunks, { type: "video/webm" })));
    };
    rec.current = r;
  };
  const begin = () => rec.current?.state === "inactive" && rec.current.start(1000);
  const stop = () => rec.current?.state === "recording" && rec.current.stop();

  return { prepare, begin, stop, url, reset: () => setUrl(null) };
}