import { createFileRoute } from "@tanstack/react-router";
import DemoChat from "@/components/demo/DemoChat";

export const Route = createFileRoute("/demo/")({
  head: () => ({ meta: [{ title: "Live demo | Marioplan" }] }),
  component: () => <DemoChat key="promacta" caseId="promacta" />,
});