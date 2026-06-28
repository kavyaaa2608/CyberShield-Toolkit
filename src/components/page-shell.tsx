import type { ReactNode } from "react";

export function PageShell({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <header className="mb-8">
        {eyebrow ? (
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        {description ? (
          <p className="mt-3 max-w-2xl text-muted-foreground">{description}</p>
        ) : null}
      </header>
      {children}
    </div>
  );
}

export function RiskBadge({ level }: { level: "Low" | "Medium" | "High" }) {
  const map = {
    Low: "bg-accent/15 text-accent border-accent/30",
    Medium: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    High: "bg-destructive/15 text-destructive border-destructive/40",
  } as const;
  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${map[level]}`}>
      {level} Risk
    </span>
  );
}