import { pageHead } from "@/lib/site";
import { createFileRoute } from "@tanstack/react-router";
import DemoChat from "@/components/demo/DemoChat";

export const Route = createFileRoute("/demo/")({
  head: () => pageHead({
    title: "Live demo | Marioplan",
    description: "Try Marioplan on a sample case: a denied Promacta appeal, with simulated AI replies.",
    path: "/demo/",
  }),
  component: () => <DemoChat key="promacta" caseId="promacta" />,
});