# CyberShield Toolkit — Plan

A fully client-side cybersecurity awareness site. No backend, no storage, no network calls. All logic runs in the browser.

## Pages / Routes

- `/` — Home (intro + grid of 6 tool cards linking to each tool)
- `/about` — About / disclaimer
- `/tools/password-strength`
- `/tools/password-generator`
- `/tools/phishing-detector`
- `/tools/scam-detector`
- `/tools/url-checker`
- `/tools/hash-generator`

Shared layout route with top nav (Home, Tools dropdown, About) and footer noting "Educational use only — nothing leaves your browser."

## Tools (logic spec)

**1. Password Strength Checker**
- Inputs: password (with show/hide).
- Checks: length (≥8, ≥12, ≥16), lowercase, uppercase, digit, special char, repeated chars, common-password list (small embedded set).
- Output: score 0–5 with label (Very Weak → Very Strong), progress bar, checklist of met/unmet criteria, improvement tips.

**2. Secure Password Generator**
- Controls: length slider (8–64), toggles for lowercase, uppercase, numbers, symbols, exclude ambiguous chars.
- Uses `window.crypto.getRandomValues`.
- Copy-to-clipboard button with toast; regenerate button.

**3. Phishing Email Detector**
- Textarea for pasted email.
- Rule checks: urgency words (urgent, immediately, suspended, verify now), credential/OTP requests, generic greetings (Dear customer/user), mismatched/suspicious links (extract via regex, flag IP URLs, punycode, non-matching display vs href when present, shorteners), attachments mentions, threats, reward/lottery, sender spoof hints ("noreply", lookalike domains).
- Output: risk level (Low/Medium/High), numeric score, list of triggered reasons with the matched snippet.

**4. Scam Message Detector**
- Textarea for SMS/chat.
- Categories with keyword sets: prize/lottery, payment/refund requests, banking (KYC, account blocked), OTP requests, crypto (investment, doubling, wallet), urgency, impersonation (police, courier, delivery), suspicious links.
- Output: likelihood (Low/Medium/High), category badges, explanations.

**5. URL Safety Checker**
- Input: URL string (parsed with `URL` constructor; graceful invalid handling).
- Heuristics: protocol (http vs https), length > 75, IP-literal host, hyphen count > 3, '@' in URL, subdomain depth > 3, suspicious TLDs, suspicious keywords (login, verify, bank, free, gift, update), shortener domains, punycode/`xn--`.
- Output: risk classification + per-check breakdown + prominent "heuristic only, not a malware scanner" disclaimer.

**6. Hash Generator**
- Input: text.
- MD5: tiny embedded JS implementation (no npm runtime fetch; ship as local util).
- SHA-1 and SHA-256: `window.crypto.subtle.digest`.
- Output: three hash fields with copy buttons; MD5/SHA-1 labeled "Legacy — not for security", SHA-256 labeled "Recommended".

## Home & About

- **Home**: hero ("CyberShield Toolkit — Browser-based security tools for awareness"), 6 tool cards with icon + short description, privacy guarantee strip.
- **About**: purpose (education/awareness), how it works (100% client-side), what it is not (not a replacement for antivirus / professional audits), no data collection statement.

## Design direction

- Dark security-themed palette: deep navy background, slate cards, cyan/emerald accents for safe, amber/red for risk states.
- Typography: Inter for body, JetBrains Mono for hashes/passwords/URLs.
- Lucide icons (Shield, KeyRound, Wand2, MailWarning, MessageSquareWarning, Link, Hash).
- shadcn/ui primitives (Card, Button, Input, Textarea, Slider, Switch, Progress, Badge, Tabs, Tooltip, Sonner toasts).
- Risk visualizations: colored Progress bars + Badge pills + reason lists.

## Technical notes

- All tool logic in `src/lib/tools/*.ts` (pure functions, unit-testable, no I/O).
- No `localStorage`, no fetch, no analytics. State lives in component `useState` only.
- SEO: per-route `head()` with unique title/description; single H1 per page; semantic sections.
- Update root `__root.tsx` metadata to CyberShield Toolkit defaults.
- Replace placeholder `src/routes/index.tsx`.

## Out of scope

- Real malware/URL reputation lookups (would require an API).
- Saving history of checks.
- Auth, accounts, Lovable Cloud.
