import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import NumberField from './NumberField';
import UnitToggle from './UnitToggle';
import ResultsPanel from './ResultsPanel';
import { calculateEmi, toMonths } from '../utils/emi';
import { validateAmount, validateRate, validateTenure } from '../utils/validation';
import { formatINR } from '../utils/format';

const DEFAULTS = { amount: '1000000', rate: '9', tenure: '5', unit: 'years' };

export default function Calculator() {
  const [form, setForm] = useState(DEFAULTS);
  const update = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  const errors = {
    amount: validateAmount(form.amount),
    rate: validateRate(form.rate),
    tenure: validateTenure(form.tenure, form.unit),
  };
  const isValid = !errors.amount && !errors.rate && !errors.tenure;
  const months = isValid ? toMonths(form.tenure, form.unit) : 0;

  // Recalculate only when inputs change; null when any input is invalid.
  const result = useMemo(
    () => (isValid ? calculateEmi(form.amount, form.rate, months) : null),
    [isValid, form.amount, form.rate, months]
  );

  // Convert the tenure value when the unit is switched so the loan stays the same.
  const changeUnit = (unit) => {
    if (unit === form.unit) return;
    setForm((f) => {
      const n = Number(f.tenure);
      if (f.tenure.trim() === '' || !Number.isFinite(n)) return { ...f, unit };
      const tenure = unit === 'months' ? String(Math.round(n * 12)) : String(+(n / 12).toFixed(2));
      return { ...f, unit, tenure };
    });
  };

  const tenureSlider = form.unit === 'years'
    ? { min: 1, max: 30, step: 1, minLabel: '1 yr', maxLabel: '30 yrs' }
    : { min: 1, max: 360, step: 1, minLabel: '1 mo', maxLabel: '360 mo' };

  return (
    <div className="grid">
      <section className="card" aria-labelledby="loan-details">
        <div className="card__head">
          <h2 id="loan-details">Loan details</h2>
          <button type="button" className="btn btn--ghost" onClick={() => setForm(DEFAULTS)}>
            <RotateCcw size={16} aria-hidden="true" /> Reset
          </button>
        </div>

        <NumberField
          id="amount" label="Loan amount" prefix="₹"
          value={form.amount} onChange={update('amount')} error={errors.amount}
          hint={!errors.amount ? formatINR(Number(form.amount)) : undefined}
          slider={{ min: 10000, max: 100000000, step: 10000, minLabel: '₹10K', maxLabel: '₹10 Cr' }}
        />
        <NumberField
          id="rate" label="Annual interest rate" suffix="%"
          value={form.rate} onChange={update('rate')} error={errors.rate}
          slider={{ min: 0, max: 40, step: 0.1, minLabel: '0%', maxLabel: '40%' }}
        />
        <NumberField
          id="tenure" label="Loan tenure"
          suffix={form.unit === 'years' ? 'Yr' : 'Mo'}
          value={form.tenure} onChange={update('tenure')} error={errors.tenure}
          extra={<UnitToggle unit={form.unit} onChange={changeUnit} />}
          slider={tenureSlider}
        />
      </section>

      <ResultsPanel result={result} months={months} />
    </div>
  );
}
