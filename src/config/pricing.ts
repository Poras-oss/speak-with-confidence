// What Premium costs, by the buyer's country. Change a price here and every page,
// the upgrade window and the amount charged follow.
export const PREMIUM_DAYS = 30;

export interface Price {
  /** In the smallest unit (paise or cents), as Razorpay expects. */
  amount: number;
  currency: "INR" | "USD";
  /** As shown to people, for example "$19". */
  label: string;
  /** Zero in the same currency, for the free plan. */
  free: string;
}

const INDIA: Price = { amount: 69900, currency: "INR", label: "₹699", free: "₹0" };
const HIGH_INCOME: Price = { amount: 1900, currency: "USD", label: "$19", free: "$0" };
// About ₹699 in dollars (92.8 rupees to the dollar on 23 December 2026).
const ELSEWHERE: Price = { amount: 750, currency: "USD", label: "$7.50", free: "$0" };

const HIGH_INCOME_COUNTRIES = new Set(
  (
    "US CA AU NZ GB IE " + // English-speaking
    "DE FR NL BE LU AT CH LI MC IT ES PT AD SM VA MT CY " + // Western and Southern Europe
    "SE NO DK FI IS GL FO " + // Nordics
    "JP KR SG HK TW MO " + // East Asia
    "AE QA KW SA BH IL" // Middle East
  ).split(" "),
);

/** `country` is a two-letter code. An unknown country pays the high-income price. */
export function priceFor(country: string | null | undefined): Price {
  const code = (country ?? "").toUpperCase();
  if (code === "IN") return INDIA;
  const known = /^[A-Z]{2}$/.test(code) && code !== "XX";
  return !known || HIGH_INCOME_COUNTRIES.has(code) ? HIGH_INCOME : ELSEWHERE;
}
