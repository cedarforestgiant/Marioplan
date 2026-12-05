import { Fragment } from "react";
import { UserMessage, AssistantMessage } from "@/components/demo/Message";
import Thinking from "@/components/demo/Thinking";
import { INTRO, TURNS } from "@/lib/demoScript";

function Divider({ label }) {
  return <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground"><span className="h-px flex-1 bg-border" />{label}<span className="h-px flex-1 bg-border" /></div>;
}

export default function Thread({ step, pending }) {
  const p = pending ? TURNS[pending.i] : null;
  return (
    <div className="space-y-6">
      <AssistantMessage text={INTRO} />
      {TURNS.slice(0, step).map((t, i) => (
        <Fragment key={i}>
          {t.divider && <Divider label={t.divider} />}
          <UserMessage text={t.reply} attachments={t.attachments} />
          {t.assistant.map((m, j) => (
            <AssistantMessage key={j} {...m} hideAvatar={j > 0} delay={i === step - 1 ? j * 0.6 : 0} />
          ))}
        </Fragment>
      ))}
      {p && (
        <>
          {p.divider && <Divider label={p.divider} />}
          <UserMessage text={p.reply} attachments={p.attachments} />
          <Thinking lines={p.thinking} current={pending.s} />
        </>
      )}
    </div>
  );
}