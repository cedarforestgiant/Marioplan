import { motion } from "framer-motion";
import { Paperclip, Link2 } from "lucide-react";
import ObjectionCard from "@/components/demo/ObjectionCard";
import CriteriaCard from "@/components/demo/CriteriaCard";
import BriefCard from "@/components/demo/BriefCard";
import OutcomeCard from "@/components/demo/OutcomeCard";
import RefusalCard from "@/components/demo/RefusalCard";
import ModelLogo from "@/components/demo/ModelLogo";
import { modelById } from "@/lib/models";

const CARDS = {
  objection: ObjectionCard,
  criteria: CriteriaCard,
  brief: BriefCard,
  outcome: OutcomeCard,
  refusal: RefusalCard,
};

export function Avatar({ hidden }) {
  return <span className={`h-8 w-8 shrink-0 rounded-lg bg-primary text-primary-foreground grid place-items-center font-heading text-base ${hidden ? "invisible" : ""}`}>M</span>;
}

export function UserMessage({ text, attachments }) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-end gap-1.5">
      {attachments?.length > 0 && (
        <div className="flex flex-wrap justify-end gap-1.5">
          {attachments.map((a) => (
            <span key={a} className="inline-flex items-center gap-1 rounded-md border border-border bg-card px-2 py-1 text-xs"><Paperclip className="h-3 w-3" />{a}</span>
          ))}
        </div>
      )}
      <div className="max-w-[80%] rounded-2xl rounded-br-md bg-primary text-primary-foreground px-4 py-2.5 text-sm">{text}</div>
    </motion.div>
  );
}

export function AssistantMessage({ text, card, cardProps, chips, after, by, delay = 0, hideAvatar }) {
  const Card = card ? CARDS[card] : null;
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }} className="flex gap-3">
      <Avatar hidden={hideAvatar} />
      <div className="flex-1 min-w-0 max-w-[92%] space-y-3">
        {by && (
          <div className="inline-flex items-center gap-1.5 text-xs text-muted-foreground pt-1.5">
            <ModelLogo id={by} className="h-3.5 w-3.5" /> {modelById(by).name}
          </div>
        )}
        <p className="text-sm leading-relaxed text-foreground/90 pt-1">{text}</p>
        {chips && (
          <div className="flex flex-wrap gap-1.5">
            {chips.map((c) => (
              <span key={c} className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
                <Link2 className="h-3 w-3" />{c}
              </span>
            ))}
          </div>
        )}
        {after && <p className="text-sm leading-relaxed text-foreground/90">{after}</p>}
        {Card && <Card {...cardProps} />}
      </div>
    </motion.div>
  );
}