import ModelLogo from "@/components/demo/ModelLogo";

export default function RefusalCard({ modelId, reason }) {
  return (
    <div className="rounded-xl border border-border bg-muted/60 p-4 flex gap-3">
      <ModelLogo id={modelId} className="h-5 w-5 mt-0.5" />
      <div>
        <div className="text-sm font-medium">This model can't help with this request</div>
        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{reason}</p>
      </div>
    </div>
  );
}