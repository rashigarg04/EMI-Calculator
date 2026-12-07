const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

// Rounds to the nearest rupee and uses Indian digit grouping (e.g. Rs 10,00,000).
export const formatINR = (value) => inr.format(Math.round(value));
