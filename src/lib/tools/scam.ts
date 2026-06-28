export type ScamFinding = { category: string; reason: string; snippet?: string; weight: number };
export type ScamResult = {
  score: number;
  likelihood: "Low" | "Medium" | "High";
  findings: ScamFinding[];
  categories: string[];
};

const RULES: { category: string; reason: string; weight: number; re: RegExp }[] = [
  { category: "Prize/Lottery", reason: "Claims you won a prize, lottery, or gift", weight: 3, re: /\b(congratulations|you (have )?won|lottery|jackpot|lucky winner|claim (your )?(prize|reward|gift))\b/gi },
  { category: "Payment", reason: "Asks for payment, fee, or refund", weight: 3, re: /\b(processing fee|small fee|pay (now|here|us)|refund (pending|amount)|wire transfer|send (money|payment))\b/gi },
  { category: "Banking", reason: "Banking / KYC scam indicators", weight: 3, re: /\b(kyc|account (will be )?(blocked|suspended|closed)|update your (bank|kyc|pan)|debit card (block|expire))\b/gi },
  { category: "OTP", reason: "Asks for OTP, PIN, or CVV", weight: 4, re: /\b(otp|one[- ]?time (password|code|pin)|share (the )?(otp|pin|cvv)|verification code)\b/gi },
  { category: "Crypto", reason: "Cryptocurrency investment / doubling scam", weight: 3, re: /\b(double your (btc|bitcoin|crypto)|guaranteed returns|investment opportunity|crypto giveaway|wallet address)\b/gi },
  { category: "Urgency", reason: "Creates false urgency", weight: 1, re: /\b(immediately|within \d+ (minutes|hours)|act now|last chance|expires today|urgent)\b/gi },
  { category: "Impersonation", reason: "Impersonates an authority or delivery service", weight: 2, re: /\b(police|cbi|income tax|courier|customs|fedex|dhl|delivery (failed|pending)|parcel held)\b/gi },
  { category: "Suspicious Link", reason: "Contains a link", weight: 1, re: /https?:\/\/\S+/gi },
  { category: "Shortener", reason: "Uses a URL shortener", weight: 2, re: /\b(bit\.ly|tinyurl\.com|t\.co|goo\.gl|cutt\.ly|is\.gd)\b/gi },
  { category: "Contact", reason: "Asks you to call or WhatsApp an unknown number", weight: 2, re: /\b(call (us )?(on|at)|whatsapp (us|me|on)|reply (yes|y) to)\b/gi },
];

export function analyzeMessage(text: string): ScamResult {
  const findings: ScamFinding[] = [];
  const cats = new Set<string>();
  for (const r of RULES) {
    const m = text.match(r.re);
    if (m && m.length) {
      findings.push({ category: r.category, reason: r.reason, snippet: m.slice(0, 2).join(", "), weight: r.weight });
      cats.add(r.category);
    }
  }
  const score = findings.reduce((s, f) => s + f.weight, 0);
  const likelihood: ScamResult["likelihood"] = score >= 7 ? "High" : score >= 3 ? "Medium" : "Low";
  return { score, likelihood, findings, categories: [...cats] };
}