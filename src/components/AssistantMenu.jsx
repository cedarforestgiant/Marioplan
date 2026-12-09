import { Link, useNavigate } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel } from "@/components/ui/dropdown-menu";
import { ASSISTANTS } from "@/lib/assistants";

export default function AssistantMenu() {
  const navigate = useNavigate();
  return (
    <div className="flex items-center text-[13px] text-muted-foreground">
      <Link to="/assistants" className="px-2 h-8 flex items-center rounded-md hover:text-foreground transition">
        Connect your AI
      </Link>
      <DropdownMenu>
        <DropdownMenuTrigger aria-label="Choose an assistant"
          className="h-8 px-1 rounded-md hover:text-foreground transition outline-none">
          <ChevronDown className="h-3.5 w-3.5" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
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