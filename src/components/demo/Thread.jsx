import { Fragment } from "react";
import { UserMessage, AssistantMessage } from "@/components/demo/Message";
import Thinking from "@/components/demo/Thinking";

function Divider({ label }) {
  return <div className="flex items-center gap-3 text-xs text-muted-foreground"><span className="h-px flex-1 bg-border" />{label}<span className="h-px flex-1 bg-border" /></div>;
}

function Exchange({ t, animate }) {
  return (
    <>
      {t.divider && <Divider label={t.divider} />}
      <UserMessage text={t.reply} attachments={t.attachments} />
      {t.assistant.map((m, j) => (
        <AssistantMessage key={j} {...m} hideAvatar={j > 0} delay={animate ? j * 0.6 : 0} />
      ))}
    </>
  );
}

// extras: exchanges ({ before, t }) shown just before turn `before`, e.g. a repeated refusal.
export default function Thread({ intro, turns, step, pending, extras = [] }) {
  const p = pending?.t;
  return (
    <div className="space-y-6">
      <AssistantMessage text={intro} />
      {turns.slice(0, step + 1).map((t, i) => (
        <Fragment key={i}>
          {extras.filter((x) => x.before === i).map((x, k) => <Exchange key={k} t={x.t} animate={false} />)}
          {i < step && <Exchange t={t} animate={i === step - 1} />}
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