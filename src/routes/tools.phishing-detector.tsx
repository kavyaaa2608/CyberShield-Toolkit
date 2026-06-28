import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AlertTriangle } from "lucide-react";
import { PageShell, RiskBadge } from "../components/page-shell";
import { analyzeEmail } from "../lib/tools/phishing";

export const Route = createFileRoute("/tools/phishing-detector")({
  head: () => ({
    meta: [
      { title: "Phishing Email Detector — CyberShield Toolkit" },
      { name: "description", content: "Paste an email and get a heuristic phishing risk score. Browser-only — your email text never leaves your device." },
      { property: "og:title", content: "Phishing Email Detector" },
      { property: "og:description", content: "Rule-based phishing analysis with explained risk indicators." },
    ],
  }),
  component: PhishingPage,
});

const SAMPLE = `Dear Customer,

Your account has been suspended. Verify immediately or it will be terminated within 24 hours.
Click here to confirm your password: http://192.168.0.1/login

Thank you,
Security Team`;

function PhishingPage() {
  const [text, setText] = useState("");
  const result = useMemo(() => (text.trim() ? analyzeEmail(text) : null), [text]);

  return (
    <PageShell
      eyebrow="Tool · Email"
      title="Phishing Email Detector"
      description="Paste an email below. The analyzer checks for urgency, credential requests, generic greetings, and suspicious links."
    >
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex items-center justify-between">
          <label htmlFor="email" className="text-sm font-medium">Email text</label>
          <button
            type="button"
            onClick={() => setText(SAMPLE)}
            className="text-xs text-primary hover:underline"
          >
            Load sample
          </button>
        </div>
        <textarea
          id="email"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste the suspicious email here..."
          rows={10}
          className="mt-2 w-full resize-y rounded-md border border-input bg-background px-3 py-2 font-mono text-sm outline-none focus:border-primary"
        />

        {result ? (
          <div className="mt-6 rounded-lg border border-border bg-background/40 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-semibold">Analysis</h2>
              <RiskBadge level={result.risk} />
            </div>
            <p className="mt-1 text-sm text-muted-foreground">Score: {result.score}</p>

            {result.findings.length === 0 ? (
              <p className="mt-4 text-sm text-accent">No phishing indicators matched. Stay alert anyway — heuristics miss things.</p>
            ) : (
              <ul className="mt-4 space-y-3">
                {result.findings.map((f, i) => (
                  <li key={i} className="flex gap-3 rounded-md border border-border/60 bg-card p-3 text-sm">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                    <div>
                      <p className="font-medium">{f.reason}</p>
                      {f.snippet ? <p className="mt-1 break-all font-mono text-xs text-muted-foreground">“{f.snippet}”</p> : null}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : null}
      </div>
    </PageShell>
  );
}