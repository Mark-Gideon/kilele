export const kes = (n: number) =>
  "KES " + Math.round(n).toLocaleString("en-KE", { maximumFractionDigits: 0 });

/** Normalise a Kenyan phone number to 2547XXXXXXXX / 2541XXXXXXXX. Returns null if invalid. */
export function normalisePhone(input: string): string | null {
  const digits = input.replace(/\D/g, "");
  let n = digits;
  if (n.startsWith("0") && n.length === 10) n = "254" + n.slice(1);
  else if ((n.startsWith("7") || n.startsWith("1")) && n.length === 9) n = "254" + n;
  if (/^254(7|1)\d{8}$/.test(n)) return n;
  return null;
}

export const cn = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(" ");
