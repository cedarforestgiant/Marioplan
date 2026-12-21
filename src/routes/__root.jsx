import { useEffect } from "react";
import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import { DefaultCatchBoundary } from "@/components/DefaultCatchBoundary";
import { NotFound } from "@/components/NotFound";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/lib/AuthContext";
import { Base44Scripts } from "base44:document";
import appCss from "@/index.css?url";
import { SITE_URL, asset } from "@/lib/site";
import { recordLanding } from "@/lib/attribution";

const DEFAULT_TITLE = "Marioplan: Medicare care companion for accessing high cost medications";
const DEFAULT_DESCRIPTION = "Marioplan: Medicare care companion for accessing high cost medications.";

export const Route = createRootRoute({
  // Per-page <title>/meta come from each route's head(); this is the shared base.
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: DEFAULT_TITLE },
      { name: "description", content: DEFAULT_DESCRIPTION },
      { property: "og:site_name", content: "Marioplan" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: DEFAULT_TITLE },
      { property: "og:description", content: DEFAULT_DESCRIPTION },
      { property: "og:image", content: `${SITE_URL}/og-image.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Marioplan. A denial isn't the last word. A daughter and her father sitting together at his desk." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${SITE_URL}/og-image.jpg` },
    ],
    links: [
      { rel: "icon", href: asset("favicon.ico"), sizes: "any" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: asset("favicon-32.png") },
      { rel: "icon", type: "image/png", sizes: "192x192", href: asset("icon-192.png") },
      { rel: "apple-touch-icon", sizes: "180x180", href: asset("apple-touch-icon.png") },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@300..700&family=Caveat:wght@500;600&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Newsreader:opsz,wght@6..72,400;6..72,500&display=swap" },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  errorComponent: DefaultCatchBoundary,
  // An unknown address renders in place of RootComponent, so wrap it the same way: the static 404.html
  // (prerendered from /404, inside RootComponent) then hydrates without a mismatch.
  notFoundComponent: () => (
    <AuthProvider>
      <NotFound />
      <Toaster />
    </AuthProvider>
  ),
  shellComponent: RootDocument,
  component: RootComponent,
});

function RootComponent() {
  // Note how the visitor arrived (first page, referring site, campaign tags), for the waitlist. See attribution.js.
  useEffect(() => recordLanding(), []);
  return (
    <AuthProvider>
      <Outlet />
      <Toaster />
    </AuthProvider>
  );
}

// The document. There is no index.html: the server renders <html> from here.
function RootDocument({ children }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      {/* data-react-root: the builder's preview bridge looks for #root and falls back to this. */}
      <body data-react-root="true">
        {children}
        <Base44Scripts />
        <Scripts />
      </body>
    </html>
  );
}