import { createFileRoute } from "@tanstack/react-router";
import AssistantsLanding from "@/components/assistants/AssistantsLanding";

export const Route = createFileRoute("/assistants")({
  head: () => ({ meta: [{ title: "Use Marioplan from your assistant | Marioplan" }] }),
  component: () => <AssistantsLanding />,
});