import { useRef, useState } from "react";

// Records the current browser tab to a WebM file (Chrome / Edge).
export default function useTabRecorder() {
  const rec = useRef(null);
  const [url, setUrl] = useState(null);

  const start = async () => {
    const stream = await navigator.mediaDevices.getDisplayMedia({
      video: { frameRate: 30, displaySurface: "browser" },
      audio: false,
      preferCurrentTab: true,
      selfBrowserSurface: "include",
    });
    const type = MediaRecorder.isTypeSupported("video/webm;codecs=vp9") ? "video/webm;codecs=vp9" : "video/webm";
    const chunks = [];
    const r = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 8_000_000 });
    r.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    r.onstop = () => {
      stream.getTracks().forEach((t) => t.stop());
      setUrl(URL.createObjectURL(new Blob(chunks, { type: "video/webm" })));
    };
    r.start(1000);
    rec.current = r;
  };
  const stop = () => rec.current?.state === "recording" && rec.current.stop();

  return { start, stop, url, reset: () => setUrl(null) };
}