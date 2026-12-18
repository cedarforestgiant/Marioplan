import { pageHead } from "@/lib/site";
import { createFileRoute } from "@tanstack/react-router";
import DemoChat from "@/components/demo/DemoChat";

export const Route = createFileRoute("/demo/epoetin-beta")({
  head: () => pageHead({
    title: "Mircera request | Marioplan",
    description: "Try Marioplan on a sample case: a denied Mircera request, with simulated AI replies.",
    path: "/demo/epoetin-beta/",
  }),
  component: () => <DemoChat key="epo" caseId="epo" />,
});