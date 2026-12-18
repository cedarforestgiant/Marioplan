import { pageHead } from "@/lib/site";
import { createFileRoute } from "@tanstack/react-router";
import AssistantsLanding from "@/components/assistants/AssistantsLanding";

export const Route = createFileRoute("/assistants")({
  validateSearch: (search) => ({ assistant: typeof search.assistant === "string" ? search.assistant : undefined }),
  head: () => pageHead({
    title: "Use Marioplan from your assistant | Marioplan",
    description: "Coming soon: connect Marioplan to your AI assistant to track your case and status.",
    path: "/assistants/",
  }),
  component: AssistantsPage,
});

function AssistantsPage() {
  const { assistant } = Route.useSearch();
  return <AssistantsLanding selected={assistant} />;
}