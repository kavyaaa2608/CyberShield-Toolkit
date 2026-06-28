export type StrengthResult = {
  score: 0 | 1 | 2 | 3 | 4 | 5;
  label: string;
  percent: number;
  checks: { label: string; passed: boolean }[];
  suggestions: string[];
};

const COMMON = new Set([
  "password","123456","123456789","qwerty","abc123","password1","111111",
  "iloveyou","admin","welcome","letmein","monkey","dragon","football",
  "passw0rd","000000","12345678","qwerty123",
]);

export function analyzePassword(pw: string): StrengthResult {
  const checks = [
    { label: "At least 8 characters", passed: pw.length >= 8 },
    { label: "12+ characters (recommended)", passed: pw.length >= 12 },
    { label: "Contains lowercase letters", passed: /[a-z]/.test(pw) },
    { label: "Contains uppercase letters", passed: /[A-Z]/.test(pw) },
    { label: "Contains numbers", passed: /\d/.test(pw) },
    { label: "Contains special characters", passed: /[^A-Za-z0-9]/.test(pw) },
    { label: "No obvious repeats (aaaa, 1111)", passed: !!pw && !/(.)\1{3,}/.test(pw) },
    { label: "Not a common password", passed: !!pw && !COMMON.has(pw.toLowerCase()) },
  ];

  let score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  if (pw.length >= 16) score++;
  if (COMMON.has(pw.toLowerCase()) || /(.)\1{3,}/.test(pw)) score = Math.max(0, score - 2);
  if (!pw) score = 0;
  const finalScore = Math.min(5, Math.max(0, score)) as StrengthResult["score"];

  const labels = ["Empty", "Very Weak", "Weak", "Fair", "Strong", "Very Strong"];
  const suggestions: string[] = [];
  if (pw.length < 12) suggestions.push("Use at least 12 characters — longer is exponentially stronger.");
  if (!/[A-Z]/.test(pw)) suggestions.push("Mix in uppercase letters.");
  if (!/[a-z]/.test(pw)) suggestions.push("Mix in lowercase letters.");
  if (!/\d/.test(pw)) suggestions.push("Add numbers.");
  if (!/[^A-Za-z0-9]/.test(pw)) suggestions.push("Add special characters like !@#$%^&*.");
  if (COMMON.has(pw.toLowerCase())) suggestions.push("Avoid common passwords on breach lists.");
  if (/(.)\1{3,}/.test(pw)) suggestions.push("Avoid repeating the same character.");

  return {
    score: finalScore,
    label: labels[finalScore],
    percent: (finalScore / 5) * 100,
    checks,
    suggestions,
  };
}