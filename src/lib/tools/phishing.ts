export type Finding = { reason: string; snippet?: string; weight: number };
export type PhishingResult = {
  score: number;
  risk: "Low" | "Medium" | "High";
  findings: Finding[];
};

const URGENCY = /\b(urgent|immediately|asap|right now|within 24 hours|account.*(suspended|locked|disabled)|verify (now|your account)|action required|final notice)\b/gi;
const CREDS = /\b(login|sign[- ]?in|password|verify your identity|confirm your (account|password|details)|one[- ]?time (password|code)|otp|2fa code)\b/gi;
const GREETINGS = /\b(dear (customer|user|valued customer|member|sir\/madam)|hello user|attention user)\b/gi;
const REWARDS = /\b(congratulations|you (have )?won|claim your (prize|reward|gift)|lottery|free (iphone|gift card)|winner)\b/gi;
const THREATS = /\b(legal action|police|lawsuit|will be (terminated|deleted|closed)|fine|penalty)\b/gi;
const SHORTENERS = /\b(bit\.ly|tinyurl\.com|t\.co|goo\.gl|ow\.ly|is\.gd|buff\.ly|rebrand\.ly|cutt\.ly)\b/gi;
const ATTACH = /\b(open the attachment|see attached|download the (file|invoice|document))\b/gi;
const URL_RE = /https?:\/\/[^\s)>\]]+/gi;
const IP_URL = /https?:\/\/(\d{1,3}\.){3}\d{1,3}/i;
const PUNYCODE = /xn--/i;

export function analyzeEmail(text: string): PhishingResult {
  const findings: Finding[] = [];
  const push = (regex: RegExp, reason: string, weight: number) => {
    const m = text.match(regex);
    if (m && m.length) findings.push({ reason, snippet: m.slice(0, 3).join(", "), weight });
  };

  push(URGENCY, "Urgent / threatening language pressuring quick action", 2);
  push(CREDS, "Requests credentials, OTP, or account verification", 3);
  push(GREETINGS, "Generic greeting instead of your name", 1);
  push(REWARDS, "Prize, lottery, or reward bait", 2);
  push(THREATS, "Threats of legal or account consequences", 2);
  push(ATTACH, "Pushes you to open an attachment", 1);

  const urls = text.match(URL_RE) ?? [];
  if (urls.length > 5) findings.push({ reason: "Email contains many links", weight: 1 });
  for (const u of urls) {
    if (IP_URL.test(u)) findings.push({ reason: "Link uses a raw IP address", snippet: u, weight: 3 });
    if (PUNYCODE.test(u)) findings.push({ reason: "Link uses punycode (possible lookalike domain)", snippet: u, weight: 3 });
    if (SHORTENERS.test(u)) findings.push({ reason: "Link uses a URL shortener", snippet: u, weight: 2 });
    if (u.includes("@")) findings.push({ reason: "Link contains '@' — may redirect elsewhere", snippet: u, weight: 3 });
  }

  // HTML-style mismatched anchor: <a href="x">y</a> where y is a different URL/domain
  const anchorRe = /<a[^>]+href=["']([^"']+)["'][^>]*>([^<]+)<\/a>/gi;
  let am: RegExpExecArray | null;
  while ((am = anchorRe.exec(text))) {
    const href = am[1];
    const display = am[2].trim();
    if (/^https?:\/\//i.test(display) && !href.includes(new URL(display).hostname)) {
      findings.push({ reason: "Visible link text doesn't match the actual URL", snippet: `${display} → ${href}`, weight: 3 });
    }
  }

  const score = findings.reduce((s, f) => s + f.weight, 0);
  const risk: PhishingResult["risk"] = score >= 6 ? "High" : score >= 3 ? "Medium" : "Low";
  return { score, risk, findings };
}