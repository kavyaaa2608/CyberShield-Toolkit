import { Link } from "@tanstack/react-router";
import { Shield } from "lucide-react";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/tools/password-strength", label: "Password Strength" },
  { to: "/tools/password-generator", label: "Generator" },
  { to: "/tools/phishing-detector", label: "Phishing" },
  { to: "/tools/scam-detector", label: "Scam" },
  { to: "/tools/url-checker", label: "URL" },
  { to: "/tools/hash-generator", label: "Hash" },
  { to: "/about", label: "About" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <Shield className="h-5 w-5 text-primary" />
          <span>CyberShield Toolkit</span>
        </Link>
        <nav className="hidden flex-wrap items-center gap-1 text-sm md:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-md px-2.5 py-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              activeProps={{ className: "rounded-md px-2.5 py-1.5 bg-secondary text-foreground" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}