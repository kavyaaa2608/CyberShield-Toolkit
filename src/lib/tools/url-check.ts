export type UrlCheck = { label: string; passed: boolean; detail?: string; weight: number };
export type UrlResult = {
  valid: boolean;
  error?: string;
  risk: "Low" | "Medium" | "High";
  score: number;
  checks: UrlCheck[];
  parsed?: { protocol: string; hostname: string; pathname: string };
};

const SHORTENERS = ["bit.ly","tinyurl.com","t.co","goo.gl","ow.ly","is.gd","buff.ly","rebrand.ly","cutt.ly"];
const SUSPICIOUS_TLDS = [".zip",".mov",".xyz",".top",".click",".country",".gq",".tk",".ml",".cf"];
const SUSPICIOUS_KW = ["login","verify","secure","account","update","bank","free","gift","bonus","wallet","confirm","signin"];
const IP_HOST = /^(\d{1,3}\.){3}\d{1,3}$/;

export function analyzeUrl(input: string): UrlResult {
  const trimmed = input.trim();
  if (!trimmed) {
    return { valid: false, error: "Enter a URL.", risk: "Low", score: 0, checks: [] };
  }
  let url: URL;
  try {
    url = new URL(/^https?:\/\//i.test(trimmed) ? trimmed : `http://${trimmed}`);
  } catch {
    return { valid: false, error: "Could not parse this URL.", risk: "Low", score: 0, checks: [] };
  }

  const host = url.hostname;
  const full = url.href;
  const sub = host.split(".");
  const hyphenCount = (host.match(/-/g) ?? []).length;

  const checks: UrlCheck[] = [
    { label: "Uses HTTPS", passed: url.protocol === "https:", detail: url.protocol, weight: 2 },
    { label: "Reasonable length (≤ 75 chars)", passed: full.length <= 75, detail: `${full.length} chars`, weight: 1 },
    { label: "Hostname is a domain, not an IP", passed: !IP_HOST.test(host), detail: host, weight: 3 },
    { label: "No '@' symbol in URL", passed: !full.includes("@"), weight: 3 },
    { label: "Few hyphens in hostname (≤ 3)", passed: hyphenCount <= 3, detail: `${hyphenCount} hyphens`, weight: 1 },
    { label: "Reasonable subdomain depth (≤ 3 parts)", passed: sub.length <= 3, detail: `${sub.length} parts`, weight: 1 },
    { label: "Not a punycode / lookalike domain", passed: !/xn--/i.test(host), weight: 2 },
    { label: "Not a known URL shortener", passed: !SHORTENERS.includes(host.toLowerCase()), weight: 2 },
    { label: "No suspicious TLD", passed: !SUSPICIOUS_TLDS.some((t) => host.toLowerCase().endsWith(t)), weight: 1 },
    {
      label: "No suspicious keywords in URL",
      passed: !SUSPICIOUS_KW.some((k) => full.toLowerCase().includes(k)),
      detail: SUSPICIOUS_KW.filter((k) => full.toLowerCase().includes(k)).join(", ") || undefined,
      weight: 1,
    },
  ];

  const score = checks.filter((c) => !c.passed).reduce((s, c) => s + c.weight, 0);
  const risk: UrlResult["risk"] = score >= 6 ? "High" : score >= 3 ? "Medium" : "Low";
  return {
    valid: true,
    risk,
    score,
    checks,
    parsed: { protocol: url.protocol, hostname: host, pathname: url.pathname },
  };
}