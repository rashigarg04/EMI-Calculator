import { describe, it, expect } from 'vitest';
import { calculateEmi, toMonths } from './emi';
import { validateAmount, validateRate, validateTenure } from './validation';

describe('calculateEmi', () => {
  it('calculates EMI for normal interest (10,00,000 @ 10% for 12 months)', () => {
    const res = calculateEmi(1000000, 10, 12);
    expect(res.emi).toBeCloseTo(87915.89, 1);
    expect(res.totalPayment).toBeCloseTo(res.emi * 12, 6);
    expect(res.totalInterest).toBeCloseTo(res.totalPayment - 1000000, 6);
  });

  it('handles zero interest as P / n', () => {
    const res = calculateEmi(120000, 0, 12);
    expect(res.emi).toBe(10000);
    expect(res.totalInterest).toBe(0);
  });

  it('gives lower EMI but higher interest for a longer tenure', () => {
    const short = calculateEmi(500000, 8.5, 60);
    const long = calculateEmi(500000, 8.5, 120);
    expect(long.emi).toBeLessThan(short.emi);
    expect(long.totalInterest).toBeGreaterThan(short.totalInterest);
  });

  it('returns null for invalid input', () => {
    expect(calculateEmi(-100, 10, 12)).toBeNull();
    expect(calculateEmi(100000, -1, 12)).toBeNull();
    expect(calculateEmi(100000, 10, 0)).toBeNull();
    expect(calculateEmi(100000, 10, 2.5)).toBeNull();
    expect(calculateEmi('abc', 10, 12)).toBeNull();
    expect(calculateEmi(NaN, 10, 12)).toBeNull();
  });
});

describe('toMonths', () => {
  it('converts years to months', () => {
    expect(toMonths(5, 'years')).toBe(60);
    expect(toMonths(1.5, 'years')).toBe(18);
    expect(toMonths(18, 'months')).toBe(18);
  });
});

describe('validation', () => {
  it('validates loan amount', () => {
    expect(validateAmount('')).toMatch(/required/);
    expect(validateAmount('abc')).toMatch(/valid number/);
    expect(validateAmount('9999')).toMatch(/at least/);
    expect(validateAmount('100000001')).toMatch(/cannot exceed/);
    expect(validateAmount('500000')).toBe('');
  });
  it('validates interest rate', () => {
    expect(validateRate('-1')).toMatch(/at least/);
    expect(validateRate('41')).toMatch(/cannot exceed/);
    expect(validateRate('0')).toBe('');
  });
  it('validates tenure in both units', () => {
    expect(validateTenure('', 'years')).toMatch(/required/);
    expect(validateTenure('31', 'years')).toMatch(/between/);
    expect(validateTenure('361', 'months')).toMatch(/between/);
    expect(validateTenure('0', 'months')).toMatch(/between/);
    expect(validateTenure('5.5', 'months')).toMatch(/whole number/);
    expect(validateTenure('30', 'years')).toBe('');
  });
});
