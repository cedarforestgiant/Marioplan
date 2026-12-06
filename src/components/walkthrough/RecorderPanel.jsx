import { Circle, Download, Play, RotateCcw } from "lucide-react";

export default function RecorderPanel({ url, error, onRecord, onPreview }) {
  return (
    <div className="min-h-screen grid place-items-center bg-background px-6">
      <div className="max-w-lg w-full rounded-2xl border border-border bg-card p-7">
        <h1 className="font-heading text-3xl tracking-tight">{url ? "Your walkthrough is ready" : "Record the walkthrough"}</h1>
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
          {url
            ? "Download the video and upload it to YouTube. It's a WebM file, which YouTube accepts."
            : "Plays the Promacta case, the Mircera case and the assistant page by itself, with spoken narration. When your browser asks, choose this tab and keep \"Also share tab audio\" turned on. For a sharp video, make the window full screen first."}
        </p>
        {error && <p className="mt-3 text-sm text-destructive">{error}</p>}
        <div className="mt-6 flex flex-wrap gap-3">
          {url ? (
            <>
              <a href={url} download="marioplan-walkthrough.webm" className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 h-11 text-sm font-medium hover:bg-primary/90">
                <Download className="h-4 w-4" /> Download video
              </a>
              <button onClick={onRecord} className="inline-flex items-center gap-2 rounded-full border border-border px-5 h-11 text-sm font-medium hover:bg-secondary">
                <RotateCcw className="h-4 w-4" /> Record again
              </button>
            </>
          ) : (
            <>
              <button onClick={onRecord} className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 h-11 text-sm font-medium hover:bg-primary/90">
                <Circle className="h-4 w-4 fill-current" /> Start recording
              </button>
              <button onClick={onPreview} className="inline-flex items-center gap-2 rounded-full border border-border px-5 h-11 text-sm font-medium hover:bg-secondary">
                <Play className="h-4 w-4" /> Preview without recording
              </button>
            </>
          )}
        </div>
        <p className="mt-5 text-xs text-muted-foreground">Works in Chrome or Edge on a computer. Turn your volume on so you can hear the narration while it records.</p>
      </div>
    </div>
  );
}