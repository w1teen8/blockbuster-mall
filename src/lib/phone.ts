export function extractPhoneDigits(raw: string): string {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("380")) digits = digits.slice(3);
  else if (digits.startsWith("0")) digits = digits.slice(1);
  return digits.slice(0, 9);
}

export function formatPhoneDisplay(digits: string): string {
  if (!digits) return "";
  let out = "+380";
  out += " " + digits.slice(0, 2);
  if (digits.length > 2) out += " " + digits.slice(2, 5);
  if (digits.length > 5) out += " " + digits.slice(5, 7);
  if (digits.length > 7) out += " " + digits.slice(7, 9);
  return out;
}

export function isValidPhone(digits: string): boolean {
  return digits.length === 9;
}

export function toE164(digits: string): string {
  return `+380${digits}`;
}
