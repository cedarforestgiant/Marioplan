import { createFileRoute } from "@tanstack/react-router";
import AssistantsLanding from "@/components/assistants/AssistantsLanding";

export const Route = createFileRoute("/assistants")({
  validateSearch: (search) => ({ assistant: typeof search.assistant === "string" ? search.assistant : undefined }),
  head: () => ({ meta: [{ title: "Use Marioplan from your assistant | Marioplan" }] }),
  component: AssistantsPage,
});

function AssistantsPage() {
  const { assistant } = Route.useSearch();
  return <AssistantsLanding selected={assistant} />;
}