import { createFileRoute } from "@tanstack/react-router";
import { useState, useCallback, useEffect } from "react";
import { Copy, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { PageShell } from "../components/page-shell";
import { generatePassword, type GenOpts } from "../lib/tools/password-generator";

export const Route = createFileRoute("/tools/password-generator")({
  head: () => ({
    meta: [
      { title: "Secure Password Generator — CyberShield Toolkit" },
      { name: "description", content: "Generate strong cryptographically random passwords locally in your browser." },
      { property: "og:title", content: "Secure Password Generator" },
      { property: "og:description", content: "Random passwords with customizable length and character sets. Built with the Web Crypto API." },
    ],
  }),
  component: PasswordGenPage,
});

function PasswordGenPage() {
  const [opts, setOpts] = useState<GenOpts>({
    length: 20,
    lowercase: true,
    uppercase: true,
    numbers: true,
    symbols: true,
    excludeAmbiguous: false,
  });
  const [pw, setPw] = useState("");

  const regen = useCallback(() => setPw(generatePassword(opts)), [opts]);
  useEffect(() => { regen(); }, [regen]);

  const copy = async () => {
    if (!pw) return;
    try {
      await navigator.clipboard.writeText(pw);
      toast.success("Password copied to clipboard");
    } catch {
      toast.error("Could not copy — copy manually.");
    }
  };

  const setOpt = <K extends keyof GenOpts>(k: K, v: GenOpts[K]) => setOpts((o) => ({ ...o, [k]: v }));

  return (
    <PageShell
      eyebrow="Tool · Passwords"
      title="Secure Password Generator"
      description="Generate strong, random passwords using your browser's cryptographic random source."
    >
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex items-stretch gap-2">
          <div className="flex-1 rounded-md border border-input bg-background px-3 py-3 font-mono text-sm break-all">
            {pw || <span className="text-muted-foreground">Pick at least one character set…</span>}
          </div>
          <button
            onClick={regen}
            className="inline-flex items-center justify-center rounded-md border border-border bg-secondary px-3 text-foreground hover:bg-muted"
            aria-label="Regenerate password"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
          <button
            onClick={copy}
            className="inline-flex items-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <Copy className="h-4 w-4" /> Copy
          </button>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between text-sm">
            <label htmlFor="len" className="font-medium">Length</label>
            <span className="font-mono text-primary">{opts.length}</span>
          </div>
          <input
            id="len"
            type="range"
            min={8}
            max={64}
            value={opts.length}
            onChange={(e) => setOpt("length", Number(e.target.value))}
            className="mt-2 w-full accent-primary"
          />
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <Toggle label="Lowercase (a-z)" checked={opts.lowercase} onChange={(v) => setOpt("lowercase", v)} />
          <Toggle label="Uppercase (A-Z)" checked={opts.uppercase} onChange={(v) => setOpt("uppercase", v)} />
          <Toggle label="Numbers (0-9)" checked={opts.numbers} onChange={(v) => setOpt("numbers", v)} />
          <Toggle label="Symbols (!@#…)" checked={opts.symbols} onChange={(v) => setOpt("symbols", v)} />
          <Toggle label="Exclude ambiguous (O, 0, l, 1…)" checked={opts.excludeAmbiguous} onChange={(v) => setOpt("excludeAmbiguous", v)} />
        </div>
      </div>
    </PageShell>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between rounded-md border border-border bg-background px-3 py-2 text-sm">
      <span>{label}</span>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 accent-primary" />
    </label>
  );
}