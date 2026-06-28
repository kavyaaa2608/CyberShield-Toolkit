export type GenOpts = {
  length: number;
  lowercase: boolean;
  uppercase: boolean;
  numbers: boolean;
  symbols: boolean;
  excludeAmbiguous: boolean;
};

const LOWER = "abcdefghijklmnopqrstuvwxyz";
const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const NUMS = "0123456789";
const SYMS = "!@#$%^&*()-_=+[]{};:,.<>/?";
const AMBIG = /[O0Il1|`'"\\]/g;

export function generatePassword(opts: GenOpts): string {
  let pool = "";
  if (opts.lowercase) pool += LOWER;
  if (opts.uppercase) pool += UPPER;
  if (opts.numbers) pool += NUMS;
  if (opts.symbols) pool += SYMS;
  if (opts.excludeAmbiguous) pool = pool.replace(AMBIG, "");
  if (!pool) return "";

  const out = new Array<string>(opts.length);
  const buf = new Uint32Array(opts.length);
  crypto.getRandomValues(buf);
  for (let i = 0; i < opts.length; i++) {
    out[i] = pool[buf[i] % pool.length];
  }
  return out.join("");
}