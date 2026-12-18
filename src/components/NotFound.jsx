import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import TopBar from "@/components/TopBar";
import SiteFooter from "@/components/SiteFooter";

// Branded "page not found". Rendered by the router for unknown paths, and prerendered to 404.html for GitHub Pages
// (see src/routes/404.jsx), which serves that file for any address it doesn't have.
export function NotFound({ children }) {
  useEffect(() => {
    document.title = "Page not found | Marioplan";
  }, []);
  return (
    <div className="min-h-screen font-care">
      <TopBar />
      <main className="mx-auto max-w-6xl px-6">
        <section className="max-w-xl pt-20 pb-24 lg:pt-28">
          <p className="text-sm font-medium text-primary">404</p>
          <h1 className="mt-3 text-[2.2rem] sm:text-[3.1rem] font-normal leading-[1.14] tracking-[-0.015em]">Page not found</h1>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
            {children ?? "There's no page at this address. It may have moved, or the link may have a typo."}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link to="/" className="inline-flex items-center rounded-full bg-primary text-primary-foreground px-6 h-12 text-[15px] font-medium hover:bg-primary/90 transition">
              Go to the home page
            </Link>
            <Link to="/demo" className="inline-flex items-center rounded-full border border-border bg-background/80 px-6 h-12 text-[15px] font-medium hover:bg-secondary transition">
              Try the demo
            </Link>
          </div>
        </section>
        <SiteFooter />
      </main>
    </div>
  );
}
