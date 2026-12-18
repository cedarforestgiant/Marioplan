import { Link, useNavigate } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel } from "@/components/ui/dropdown-menu";
import { ASSISTANTS } from "@/lib/assistants";

// Small "Or connect your AI" text link with a dropdown of assistants, shown below the hero buttons.
export default function AssistantMenu() {
  const navigate = useNavigate();
  return (
    <div className="flex items-center text-[13px] text-muted-foreground">
      <Link to="/assistants" className="h-7 flex items-center rounded-md hover:text-foreground transition">
        Or connect your AI
      </Link>
      <DropdownMenu>
        <DropdownMenuTrigger aria-label="Choose an assistant"
          className="h-7 px-1 rounded-md hover:text-foreground transition outline-none">
          <ChevronDown className="h-3.5 w-3.5" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-56">
          <DropdownMenuLabel className="text-xs font-medium text-muted-foreground">Not yet available</DropdownMenuLabel>
          {ASSISTANTS.map((a) => (
            <DropdownMenuItem key={a.id}
              onSelect={() => navigate({ to: "/assistants", search: a.live ? {} : { assistant: a.id } })}>
              {a.name}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
