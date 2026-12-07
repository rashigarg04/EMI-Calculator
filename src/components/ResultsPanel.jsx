import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Calculator as CalcIcon, AlertCircle } from 'lucide-react';
import { formatINR } from '../utils/format';

const COLORS = ['#0f2a4a', '#16a34a'];

export default function ResultsPanel({ result, months }) {
  if (!result) {
    return (
      <section className="card results results--empty" aria-live="polite">
        <AlertCircle size={36} aria-hidden="true" />
        <h2>No results to show</h2>
        <p>Please fix the highlighted fields on the left to see your EMI breakdown.</p>
      </section>
    );
  }

  const { emi, principal, totalInterest, totalPayment } = result;
  const interestPct = Math.round((totalInterest / totalPayment) * 100);
  const data = [
    { name: 'Principal', value: principal },
    { name: 'Interest', value: Math.max(totalInterest, 0) },
  ];

  return (
    <section className="card results" aria-live="polite">
      <div className="emi">
        <span className="emi__label"><CalcIcon size={16} aria-hidden="true" /> Monthly EMI</span>
        <strong className="emi__value">{formatINR(emi)}</strong>
        <span className="emi__sub">for {months} month{months === 1 ? '' : 's'}</span>
      </div>

      <div className="chart" role="img" aria-label={`Principal ${100 - interestPct}%, interest ${interestPct}% of total repayment`}>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie data={data} dataKey="value" innerRadius={72} outerRadius={100} paddingAngle={2} stroke="none" isAnimationActive={false}>
              {data.map((d, i) => <Cell key={d.name} fill={COLORS[i]} />)}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="chart__center"><strong>{interestPct}%</strong><span>interest</span></div>
      </div>

      <dl className="summary">
        <div><dt><i className="dot dot--navy" />Principal amount</dt><dd>{formatINR(principal)}</dd></div>
        <div><dt><i className="dot dot--green" />Total interest payable</dt><dd className="accent">{formatINR(totalInterest)}</dd></div>
        <div className="summary__total"><dt>Total repayment</dt><dd>{formatINR(totalPayment)}</dd></div>
      </dl>

      <p className="note">
        You will pay <b>{formatINR(emi)}</b> every month for {months} months, repaying{' '}
        <b>{formatINR(totalPayment)}</b> in total, of which <b>{formatINR(totalInterest)}</b> is interest.
      </p>
    </section>
  );
}
