import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Copy } from "lucide-react";
import { toast } from "sonner";
import { PageShell } from "../components/page-shell";
import { md5 } from "../lib/tools/md5";

export const Route = createFileRoute("/tools/hash-generator")({
  head: () => ({
    meta: [
      { title: "Hash Generator — CyberShield Toolkit" },
      { name: "description", content: "Generate MD5, SHA-1, and SHA-256 hashes from text locally in your browser." },
      { property: "og:title", content: "Hash Generator" },
      { property: "og:description", content: "Local-only hash generator. SHA-256 recommended; MD5 and SHA-1 marked legacy." },
    ],
  }),
  component: HashPage,
});

async function sha(algo: "SHA-1" | "SHA-256", text: string) {
  const data = new TextEncoder().encode(text);
  const buf = await crypto.subtle.digest(algo, data);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function HashPage() {
  const [text, setText] = useState("");
  const [hashes, setHashes] = useState({ md5: "", sha1: "", sha256: "" });

  useEffect(() => {
    let cancelled = false;
    if (!text) {
      setHashes({ md5: "", sha1: "", sha256: "" });
      return;
    }
    (async () => {
      const [s1, s256] = await Promise.all([sha("SHA-1", text), sha("SHA-256", text)]);
      if (!cancelled) setHashes({ md5: md5(text), sha1: s1, sha256: s256 });
    })();
    return () => { cancelled = true; };
  }, [text]);

  return (
    <PageShell
      eyebrow="Tool · Hashes"
      title="Hash Generator"
      description="Type text to compute its MD5, SHA-1, and SHA-256 hashes in your browser. No data is sent anywhere."
    >
      <div className="rounded-xl border border-border bg-card p-6">
        <label htmlFor="t" className="text-sm font-medium">Input text</label>
        <textarea
          id="t"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type anything to hash..."
          rows={4}
          className="mt-2 w-full resize-y rounded-md border border-input bg-background px-3 py-2 font-mono text-sm outline-none focus:border-primary"
        />

        <div className="mt-6 space-y-4">
          <HashRow algo="SHA-256" value={hashes.sha256} tag="Recommended" tagClass="bg-accent/15 text-accent border-accent/30" />
          <HashRow algo="SHA-1" value={hashes.sha1} tag="Legacy" tagClass="bg-amber-500/15 text-amber-400 border-amber-500/30" />
          <HashRow algo="MD5" value={hashes.md5} tag="Legacy" tagClass="bg-amber-500/15 text-amber-400 border-amber-500/30" />
        </div>
      </div>
    </PageShell>
  );
}

function HashRow({ algo, value, tag, tagClass }: { algo: string; value: string; tag: string; tagClass: string }) {
  const copy = async () => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      toast.success(`${algo} copied`);
    } catch {
      toast.error("Could not copy.");
    }
  };
  return (
    <div className="rounded-lg border border-border bg-background/40 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="font-semibold">{algo}</span>
          <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${tagClass}`}>{tag}</span>
        </div>
        <button
          onClick={copy}
          disabled={!value}
          className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary px-2.5 py-1 text-xs hover:bg-muted disabled:opacity-50"
        >
          <Copy className="h-3 w-3" /> Copy
        </button>
      </div>
      <p className="mt-2 break-all font-mono text-xs text-muted-foreground">
        {value || <span className="italic">—</span>}
      </p>
    </div>
  );
}