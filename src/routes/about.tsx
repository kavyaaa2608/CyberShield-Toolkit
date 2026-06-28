import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Lock, BookOpen, AlertTriangle } from "lucide-react";
import { PageShell } from "../components/page-shell";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — CyberShield Toolkit" },
      { name: "description", content: "CyberShield Toolkit is a browser-only set of cybersecurity tools for awareness and education. No data is uploaded or stored." },
      { property: "og:title", content: "About — CyberShield Toolkit" },
      { property: "og:description", content: "Browser-only cybersecurity tools for awareness. No data ever leaves your device." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageShell
      eyebrow="About"
      title="Awareness, not a replacement for security software"
      description="CyberShield Toolkit is a free, browser-only collection of cybersecurity tools built to help people recognize threats and make better security choices."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Card icon={<Lock className="h-5 w-5" />} title="100% client-side">
          All six tools run entirely in your browser using local JavaScript. There is no backend, database, or analytics layer. Inputs are never uploaded, logged, or stored — close the tab and everything is gone.
        </Card>
        <Card icon={<BookOpen className="h-5 w-5" />} title="Built for education">
          The tools are designed to teach common red flags — phishing tropes, scam keywords, password weaknesses, suspicious URL patterns — so you can spot them on your own.
        </Card>
        <Card icon={<ShieldCheck className="h-5 w-5" />} title="No accounts, no tracking">
          No sign-up, no cookies for tracking, no third-party scripts collecting your inputs. Fonts are loaded from Google Fonts and the page itself is served as a static app.
        </Card>
        <Card icon={<AlertTriangle className="h-5 w-5" />} title="What this is not">
          This toolkit is not a malware scanner, not a breach lookup, and not a substitute for endpoint protection. The phishing, scam, and URL checks are <em>heuristics</em> — they can be wrong in either direction. Use judgment.
        </Card>
      </div>

      <section className="mt-10 rounded-xl border border-border bg-card p-6">
        <h2 className="text-xl font-semibold">How each tool works</h2>
        <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
          <li><strong className="text-foreground">Password Strength Checker</strong> — evaluates length, character variety, repetition, and a small list of well-known weak passwords.</li>
          <li><strong className="text-foreground">Password Generator</strong> — uses <code>crypto.getRandomValues</code> to draw cryptographically random characters from the sets you enable.</li>
          <li><strong className="text-foreground">Phishing Email Detector</strong> — runs regex-based checks for urgency, credential requests, generic greetings, mismatched anchor links, raw IPs, punycode, and shorteners.</li>
          <li><strong className="text-foreground">Scam Message Detector</strong> — matches your message against categorized keyword patterns for prize, payment, banking, OTP, crypto, and impersonation scams.</li>
          <li><strong className="text-foreground">URL Safety Checker</strong> — parses the URL and applies heuristics like HTTPS use, length, IP hostnames, hyphens, the <code>@</code> trick, subdomain depth, suspicious TLDs and keywords, and known shorteners.</li>
          <li><strong className="text-foreground">Hash Generator</strong> — computes MD5 in-browser and uses the Web Crypto API for SHA-1 and SHA-256. MD5 and SHA-1 are labeled <em>legacy</em> and should not be used for security.</li>
        </ul>
      </section>
    </PageShell>
  );
}

function Card({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">{icon}</div>
      <h3 className="text-base font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{children}</p>
    </div>
  );
}