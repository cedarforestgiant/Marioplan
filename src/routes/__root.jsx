import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import { DefaultCatchBoundary } from "@/components/DefaultCatchBoundary";
import { NotFound } from "@/components/NotFound";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/lib/AuthContext";
import { Base44Scripts } from "base44:document";
import appCss from "@/index.css?url";

export const Route = createRootRoute({
  // Per-page <title>/meta come from each route's head(); this is the shared base.
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Marioplan: Medicare care companion for accessing high cost medications" },
      { name: "description", content: "Marioplan: Medicare care companion for accessing high cost medications." },
      { property: "og:title", content: "Marioplan: Medicare care companion for accessing high cost medications" },
      { property: "og:description", content: "Marioplan: Medicare care companion for accessing high cost medications." },
      { property: "og:image", content: "https://base44.app/api/apps/6b1496c3c636faf3cc49156a/files/mp/public/6b1496c3c636faf3cc49156a/6a2c0a062145028d7a0f24fcb402b1fc_marioplan-icon-192.png" },
    ],
    links: [
      { rel: "icon", type: "image/png", sizes: "32x32", href: "https://base44.app/api/apps/6b1496c3c636faf3cc49156a/files/mp/public/6b1496c3c636faf3cc49156a/75709cf81c322384ab2068a1355e47e2_marioplan-favicon-32.png" },
      { rel: "icon", type: "image/png", sizes: "192x192", href: "https://base44.app/api/apps/6b1496c3c636faf3cc49156a/files/mp/public/6b1496c3c636faf3cc49156a/6a2c0a062145028d7a0f24fcb402b1fc_marioplan-icon-192.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "https://base44.app/api/apps/6b1496c3c636faf3cc49156a/files/mp/public/6b1496c3c636faf3cc49156a/4cf8ebe6e77eae19325669886b4540cb_marioplan-apple-touch-icon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@300..700&family=Caveat:wght@500;600&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Newsreader:opsz,wght@6..72,400;6..72,500&display=swap" },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  shellComponent: RootDocument,
  component: RootComponent,
});

function RootComponent() {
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