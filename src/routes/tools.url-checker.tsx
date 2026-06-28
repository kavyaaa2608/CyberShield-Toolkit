import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Check, X, Info } from "lucide-react";
import { PageShell, RiskBadge } from "../components/page-shell";
import { analyzeUrl } from "../lib/tools/url-check";

export const Route = createFileRoute("/tools/url-checker")({
  head: () => ({
    meta: [
      { title: "URL Safety Checker — CyberShield Toolkit" },
      { name: "description", content: "Heuristic URL safety check for HTTPS, IP hosts, the @ trick, shorteners, lookalikes, and more — all in your browser." },
      { property: "og:title", content: "URL Safety Checker" },
      { property: "og:description", content: "Inspect a URL for heuristic warning signs. Not a malware scanner." },
    ],
  }),
  component: UrlPage,
});

function UrlPage() {
  const [url, setUrl] = useState("");
  const result = useMemo(() => analyzeUrl(url), [url]);

  return (
    <PageShell
      eyebrow="Tool · URLs"
      title="URL Safety Checker"
      description="Paste a URL to inspect it. This is a heuristic analysis only — it does not check the URL against any reputation database."
    >
      <div className="rounded-xl border border-border bg-card p-6">
        <label htmlFor="url" className="text-sm font-medium">URL</label>
        <input
          id="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com/login"
          className="mt-2 w-full rounded-md border border-input bg-background px-3 py-2 font-mono text-sm outline-none focus:border-primary"
          autoComplete="off"
          spellCheck={false}
        />

        {url.trim() ? (
          result.valid ? (
            <div className="mt-6 rounded-lg border border-border bg-background/40 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold">Heuristic result</h2>
                  {result.parsed ? (
                    <p className="mt-1 font-mono text-xs text-muted-foreground">
                      {result.parsed.protocol}//{result.parsed.hostname}{result.parsed.pathname}
                    </p>
                  ) : null}
                </div>
                <RiskBadge level={result.risk} />
              </div>

              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {result.checks.map((c) => (
                  <li key={c.label} className="flex items-start gap-2 rounded-md border border-border/60 bg-card p-3 text-sm">
                    {c.passed ? (
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    ) : (
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                    )}
                    <div>
                      <p className={c.passed ? "" : "font-medium"}>{c.label}</p>
                      {c.detail ? <p className="mt-0.5 text-xs text-muted-foreground">{c.detail}</p> : null}
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-start gap-2 rounded-md border border-amber-500/30 bg-amber-500/5 p-3 text-xs text-muted-foreground">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                This is a heuristic analysis only. A "Low Risk" result does not guarantee safety, and a "High Risk" result is not proof of malice.
              </div>
            </div>
          ) : (
            <p className="mt-4 text-sm text-destructive">{result.error}</p>
          )
        ) : null}
      </div>
    </PageShell>
  );
}