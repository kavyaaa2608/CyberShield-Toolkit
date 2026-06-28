import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AlertTriangle } from "lucide-react";
import { PageShell, RiskBadge } from "../components/page-shell";
import { analyzeMessage } from "../lib/tools/scam";

export const Route = createFileRoute("/tools/scam-detector")({
  head: () => ({
    meta: [
      { title: "Scam Message Detector — CyberShield Toolkit" },
      { name: "description", content: "Analyze SMS or chat messages for scam indicators like prize claims, OTP requests, banking, and crypto scams. Runs entirely in your browser." },
      { property: "og:title", content: "Scam Message Detector" },
      { property: "og:description", content: "Heuristic detector for SMS and chat scams. No data leaves your browser." },
    ],
  }),
  component: ScamPage,
});

const SAMPLE = `Congratulations! You have won Rs 50,00,000 in our lottery.
To claim your prize, share the OTP sent to your number and pay a small processing fee of Rs 2500.
Reply YES or WhatsApp us on +91 99999 99999. Act now, offer expires today!`;

function ScamPage() {
  const [text, setText] = useState("");
  const result = useMemo(() => (text.trim() ? analyzeMessage(text) : null), [text]);

  return (
    <PageShell
      eyebrow="Tool · Messages"
      title="Scam Message Detector"
      description="Paste an SMS or chat message. The detector looks for prize, payment, OTP, banking, crypto, and impersonation patterns."
    >
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex items-center justify-between">
          <label htmlFor="msg" className="text-sm font-medium">Message text</label>
          <button
            type="button"
            onClick={() => setText(SAMPLE)}
            className="text-xs text-primary hover:underline"
          >
            Load sample
          </button>
        </div>
        <textarea
          id="msg"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste the SMS or chat message..."
          rows={8}
          className="mt-2 w-full resize-y rounded-md border border-input bg-background px-3 py-2 font-mono text-sm outline-none focus:border-primary"
        />

        {result ? (
          <div className="mt-6 rounded-lg border border-border bg-background/40 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-semibold">Likelihood</h2>
              <RiskBadge level={result.likelihood} />
            </div>
            <p className="mt-1 text-sm text-muted-foreground">Score: {result.score}</p>

            {result.categories.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {result.categories.map((c) => (
                  <span key={c} className="rounded-full border border-border bg-secondary px-2.5 py-1 text-xs">{c}</span>
                ))}
              </div>
            ) : null}

            {result.findings.length === 0 ? (
              <p className="mt-4 text-sm text-accent">No scam indicators matched. Be careful — heuristics can miss things.</p>
            ) : (
              <ul className="mt-4 space-y-3">
                {result.findings.map((f, i) => (
                  <li key={i} className="flex gap-3 rounded-md border border-border/60 bg-card p-3 text-sm">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                    <div>
                      <p className="font-medium">{f.category} — {f.reason}</p>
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