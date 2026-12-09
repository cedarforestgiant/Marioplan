import { Link, useNavigate } from "@tanstack/react-router";
import { ChevronDown, Check } from "lucide-react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuLabel } from "@/components/ui/dropdown-menu";
import { ASSISTANTS } from "@/lib/assistants";

export default function AssistantMenu() {
  const navigate = useNavigate();
  const [muse, ...others] = ASSISTANTS;
  return (
    <div className="flex items-center rounded-full border border-border bg-card text-sm font-medium">
      <Link to="/assistants" className="pl-3.5 pr-2 h-9 flex items-center gap-1.5 rounded-l-full hover:bg-accent transition">
        <span className="hidden sm:inline text-muted-foreground">Use with</span>
        <span className="text-primary">{muse.name}</span>
      </Link>
      <DropdownMenu>
        <DropdownMenuTrigger aria-label="Choose an assistant"
          className="h-9 pl-1.5 pr-2.5 border-l border-border rounded-r-full hover:bg-accent transition outline-none">
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuItem onSelect={() => navigate({ to: "/assistants" })}>
            <Check className="text-primary" /> {muse.name}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuLabel className="text-xs font-medium text-muted-foreground">Not yet available</DropdownMenuLabel>
          {others.map((a) => (
            <DropdownMenuItem key={a.id} className="pl-8"
              onSelect={() => navigate({ to: "/assistants", search: { assistant: a.id } })}>
              {a.name}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}