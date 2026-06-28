import { ShieldCheck } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-background/60">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-accent" />
          100% client-side. Nothing leaves your browser.
        </p>
        <p>For educational and cybersecurity awareness use only.</p>
      </div>
    </footer>
  );
}