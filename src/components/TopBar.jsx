import { Link } from "@tanstack/react-router";

export default function TopBar() {
  return (
    <header className="border-b border-border/70 bg-background/80 backdrop-blur sticky top-0 z-20">
      <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="h-7 w-7 rounded-md bg-primary text-primary-foreground grid place-items-center font-heading text-lg leading-none">M</span>
          <span className="font-heading text-xl tracking-tight">Marioplan</span>
        </Link>
        <div className="flex items-center gap-5">
          <Link to="/assistants" className="text-sm font-medium text-primary hover:underline underline-offset-4">Use from your assistant</Link>
          <span className="hidden sm:inline text-sm text-muted-foreground">Hackathon demo</span>
        </div>
      </div>
    </header>
  );
}