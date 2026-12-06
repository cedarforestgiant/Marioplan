import { createFileRoute } from "@tanstack/react-router";
import DemoChat from "@/components/demo/DemoChat";

export const Route = createFileRoute("/demo/epoetin-beta")({
  head: () => ({ meta: [{ title: "Mircera request | Marioplan" }] }),
  component: () => <DemoChat key="epo" caseId="epo" />,
});