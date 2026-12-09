import { Link } from "@tanstack/react-router";
import AssistantMenu from "@/components/AssistantMenu";

export default function TopBar() {
  return (
    <header className="border-b border-border/70 bg-background/80 backdrop-blur sticky top-0 z-20">
      <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="h-7 w-7 rounded-md bg-primary text-primary-foreground grid place-items-center font-heading text-lg leading-none">M</span>
          <span className="font-care text-[1.2rem] font-medium tracking-[0.005em]">Mario<span className="font-normal">plan</span></span>
        </Link>
        <AssistantMenu />
      </div>
    </header>
  );
}