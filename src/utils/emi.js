// Pure calculation logic: no React, easy to unit test.
export const LIMITS = {
  amount: { min: 10000, max: 100000000 }, // Rs 10,000 to Rs 10 crore
  rate: { min: 0, max: 40 },              // % per annum
  months: { min: 1, max: 360 },
};

export const toMonths = (value, unit) =>
  unit === 'years' ? Math.round(Number(value) * 12) : Number(value);

/**
 * Reducing-balance EMI.
 * Returns null for invalid input, otherwise unrounded numbers.
 */
export function calculateEmi(principal, annualRate, months) {
  const P = Number(principal);
  const R = Number(annualRate);
  const n = Number(months);
  if (![P, R, n].every(Number.isFinite) || P <= 0 || R < 0 || n <= 0 || !Number.isInteger(n)) {
    return null;
  }
  const r = R / 12 / 100;
  const emi = r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const totalPayment = emi * n;
  return { emi, principal: P, totalPayment, totalInterest: totalPayment - P };
}
