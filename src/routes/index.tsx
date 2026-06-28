import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import {
  KeyRound,
  Wand2,
  MailWarning,
  MessageSquareWarning,
  Link as LinkIcon,
  Hash,
  ShieldCheck,
  Lock,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CyberShield Toolkit — Browser-only security tools" },
      { name: "description", content: "Six free, browser-only cybersecurity tools: password strength, generator, phishing & scam detectors, URL checker, and hash generator." },
      { property: "og:title", content: "CyberShield Toolkit" },
      { property: "og:description", content: "Browser-only cybersecurity awareness tools. Nothing is uploaded or stored." },
    ],
  }),
  component: Index,
});

const TOOLS = [
  { to: "/tools/password-strength", icon: KeyRound, title: "Password Strength Checker", desc: "Score a password against length, complexity, and common-breach checks with improvement tips." },
  { to: "/tools/password-generator", icon: Wand2, title: "Secure Password Generator", desc: "Generate strong, cryptographically random passwords with customizable length and character sets." },
  { to: "/tools/phishing-detector", icon: MailWarning, title: "Phishing Email Detector", desc: "Paste an email and get a risk score based on urgency, credential requests, and suspicious links." },
  { to: "/tools/scam-detector", icon: MessageSquareWarning, title: "Scam Message Detector", desc: "Analyze SMS and chat messages for prize, payment, OTP, banking, and crypto-scam indicators." },
  { to: "/tools/url-checker", icon: LinkIcon, title: "URL Safety Checker", desc: "Inspect a URL for heuristic warning signs like IP hosts, '@' tricks, shorteners, and lookalikes." },
  { to: "/tools/hash-generator", icon: Hash, title: "Hash Generator", desc: "Generate MD5, SHA-1, and SHA-256 hashes locally — SHA-256 recommended, others marked legacy." },
] as const;

function Index() {
  return (
    <div>
      <section className="border-b border-border/60 bg-gradient-to-b from-secondary/40 to-transparent">
        <div className="mx-auto max-w-5xl px-4 py-16 text-center sm:py-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground">
            <Lock className="h-3.5 w-3.5 text-primary" />
            100% client-side · No accounts · No tracking
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-6xl">
            CyberShield <span className="text-primary">Toolkit</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-balance text-muted-foreground sm:text-lg">
            Six browser-only cybersecurity tools for awareness and self-defense. Everything runs locally in your browser — no data ever leaves your device.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/tools/password-strength"
              className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              Try the Password Checker
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center justify-center rounded-md border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition hover:bg-secondary"
            >
              About this toolkit
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">The Tools</h2>
            <p className="mt-1 text-muted-foreground">Pick any tool to get started. They all work offline after first load.</p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map(({ to, icon: Icon, title, desc }) => (
            <Link
              key={to}
              to={to}
              className="group rounded-xl border border-border bg-card p-5 transition hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold tracking-tight group-hover:text-primary">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </Link>
          ))}
        </div>

        <div className="mt-12 flex items-start gap-3 rounded-lg border border-accent/30 bg-accent/5 p-5 text-sm text-muted-foreground">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
          <p>
            <strong className="text-foreground">Privacy guarantee:</strong> every check runs in your browser using local JavaScript. Inputs are never uploaded, logged, or stored — refresh the page and they're gone.
          </p>
        </div>
      </section>
    </div>
  );
}
