import { LIMITS, toMonths } from './emi';
import { formatINR } from './format';

function checkNumber(raw, { label, min, max, fmt = String }) {
  const s = String(raw).trim();
  if (s === '') return `${label} is required`;
  const n = Number(s);
  if (!Number.isFinite(n)) return `${label} must be a valid number`;
  if (n < min) return `${label} must be at least ${fmt(min)}`;
  if (n > max) return `${label} cannot exceed ${fmt(max)}`;
  return '';
}

export const validateAmount = (raw) =>
  checkNumber(raw, { label: 'Loan amount', ...LIMITS.amount, fmt: formatINR });

export const validateRate = (raw) =>
  checkNumber(raw, { label: 'Interest rate', ...LIMITS.rate, fmt: (v) => `${v}%` });

export function validateTenure(raw, unit) {
  const s = String(raw).trim();
  if (s === '') return 'Loan tenure is required';
  const n = Number(s);
  if (!Number.isFinite(n)) return 'Loan tenure must be a valid number';
  if (unit === 'months' && !Number.isInteger(n)) return 'Months must be a whole number';
  const m = toMonths(n, unit);
  if (m < LIMITS.months.min || m > LIMITS.months.max) {
    return 'Loan tenure must be between 1 and 360 months (30 years)';
  }
  return '';
}
