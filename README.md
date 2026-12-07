# Loan EMI Calculator

A responsive loan EMI calculator built with React and Vite for the Credit Samadhaan Stage 2 Frontend Developer assignment.

## Overview
Enter a loan amount, annual interest rate and tenure to instantly see the monthly EMI, total interest and total repayment, with a principal-vs-interest donut chart. Frontend only, no backend.

## Features
- Number inputs with synchronized sliders for amount, rate and tenure
- Months/Years toggle (value is converted when switching)
- Inline validation; results hidden while any input is invalid
- Results update live; Indian currency formatting (₹10,00,000)
- Reset button, accessible labels, responsive layout

## Tech stack
React 18, Vite, JavaScript, CSS3, Recharts, Lucide React, Vitest

## EMI formula
`EMI = P × r × (1+r)^n / ((1+r)^n − 1)`

- P = principal, r = annual rate / 12 / 100, n = months
- If rate is 0%: `EMI = P / n`
- Total repayment = EMI × n; Total interest = Total repayment − P
- Displayed values are rounded to the nearest rupee.

## Validation rules
| Field | Rule |
|---|---|
| Loan amount | Required, number, ₹10,000 to ₹10 crore |
| Interest rate | Required, number, 0% to 40% |
| Tenure | Required, number, 1 to 360 months (30 years); whole months when in months |

## Folder structure
```
src/
  components/  Header, Calculator, NumberField, UnitToggle, ResultsPanel
  utils/       emi.js, validation.js, format.js, emi.test.js
  styles/      index.css
  App.jsx, main.jsx
```

## Installation and running
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build
```

## Tests
```bash
npm test
```

## Assumptions and limitations
- Monthly compounding, reducing-balance method; no processing fees, taxes or prepayments.
- Fractional years are rounded to whole months (e.g. 1.5 yrs = 18 months).
- The amount slider spans ₹10K to ₹10 Cr in ₹10K steps; use the text box for precise values.

## Future improvements
- Amortization schedule table and CSV export
- Component tests with React Testing Library
- Compare loan scenarios side by side, dark mode
