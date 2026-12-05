import { motion } from "framer-motion";
import { Paperclip } from "lucide-react";
import ObjectionCard from "@/components/demo/ObjectionCard";
import EvidenceCard from "@/components/demo/EvidenceCard";
import BriefCard from "@/components/demo/BriefCard";
import OutcomeCard from "@/components/demo/OutcomeCard";

const CARDS = { objection: ObjectionCard, evidence: EvidenceCard, brief: BriefCard, outcome: OutcomeCard };

export function Avatar() {
  return <span className="h-8 w-8 shrink-0 rounded-lg bg-primary text-primary-foreground grid place-items-center font-heading text-base">M</span>;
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

export function AssistantMessage({ text, card }) {
  const Card = card ? CARDS[card] : null;
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex gap-3">
      <Avatar />
      <div className="flex-1 min-w-0 max-w-[92%] space-y-3">
        <p className="text-sm leading-relaxed text-foreground/90 pt-1">{text}</p>
        {Card && <Card />}
      </div>
    </motion.div>
  );
}