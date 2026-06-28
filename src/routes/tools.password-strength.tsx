import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Eye, EyeOff, Check, X } from "lucide-react";
import { PageShell } from "../components/page-shell";
import { analyzePassword } from "../lib/tools/password-strength";

export const Route = createFileRoute("/tools/password-strength")({
  head: () => ({
    meta: [
      { title: "Password Strength Checker — CyberShield Toolkit" },
      { name: "description", content: "Check how strong a password is. Browser-only — your password is never sent anywhere." },
      { property: "og:title", content: "Password Strength Checker" },
      { property: "og:description", content: "Score a password locally for length, variety, repetition, and common-breach matches." },
    ],
  }),
  component: PasswordStrengthPage,
});

const COLORS = ["bg-muted","bg-destructive","bg-destructive","bg-amber-500","bg-accent","bg-accent"];

function PasswordStrengthPage() {
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const result = useMemo(() => analyzePassword(pw), [pw]);

  return (
    <PageShell
      eyebrow="Tool · Passwords"
      title="Password Strength Checker"
      description="Type a password to see its strength and how to improve it. Nothing is sent over the network."
    >
      <div className="rounded-xl border border-border bg-card p-6">
        <label className="text-sm font-medium" htmlFor="pw">Password</label>
        <div className="relative mt-2">
          <input
            id="pw"
            type={show ? "text" : "password"}
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            placeholder="Type a password to test..."
            className="w-full rounded-md border border-input bg-background px-3 py-2 pr-10 font-mono text-sm outline-none focus:border-primary"
            autoComplete="off"
            spellCheck={false}
          />
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
            aria-label={show ? "Hide password" : "Show password"}
          >
            {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Strength</span>
            <span className="font-semibold">{result.label}</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted">
            <div
              className={`h-full rounded-full transition-all ${COLORS[result.score]}`}
              style={{ width: `${result.percent}%` }}
            />
          </div>
        </div>

        <div className="mt-6 grid gap-2 sm:grid-cols-2">
          {result.checks.map((c) => (
            <div key={c.label} className="flex items-center gap-2 text-sm">
              {c.passed ? (
                <Check className="h-4 w-4 text-accent" />
              ) : (
                <X className="h-4 w-4 text-muted-foreground" />
              )}
              <span className={c.passed ? "text-foreground" : "text-muted-foreground"}>{c.label}</span>
            </div>
          ))}
        </div>

        {result.suggestions.length > 0 ? (
          <div className="mt-6 rounded-lg border border-amber-500/30 bg-amber-500/5 p-4">
            <h2 className="text-sm font-semibold text-amber-400">Suggestions</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              {result.suggestions.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        ) : pw ? (
          <p className="mt-6 text-sm text-accent">Excellent — no improvements suggested.</p>
        ) : null}
      </div>
    </PageShell>
  );
}