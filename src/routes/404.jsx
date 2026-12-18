import { createFileRoute } from "@tanstack/react-router";
import { NotFound } from "@/components/NotFound";

// Source of the static 404.html (vite.pages.config.js prerenders /404 to /404.html). GitHub Pages and Cloudflare Pages
// both serve that file, with a 404 status, for any address the site doesn't have. No head() here: the file hydrates
// at whatever address was requested, where only the root route's head applies, so the two must match.
export const Route = createFileRoute("/404")({
  component: () => <NotFound />,
});
