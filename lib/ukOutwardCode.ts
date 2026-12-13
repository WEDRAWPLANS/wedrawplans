/**
 * Extract a UK outward code without mistaking the first digit of the inward
 * part for a second district digit (e.g. N1 1AA is N1, not N11).
 * Also supports an outward-only value for the live coverage hint.
 */
export function getOutwardCode(postcode: string): string {
  const value = postcode.trim().toUpperCase();
  const compact = value.replace(/\s+/g, "");
  const full = compact.match(/^([A-Z]{1,2}\d[A-Z\d]?|GIR)\d[A-Z]{2}$/);
  if (full) return full[1];

  const [outward] = value.split(/\s+/);
  return /^(?:[A-Z]{1,2}\d[A-Z\d]?|GIR)$/.test(outward) ? outward : "";
}
