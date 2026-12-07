import { Landmark } from 'lucide-react';

export default function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <div className="brand">
          <span className="brand__logo"><Landmark size={20} aria-hidden="true" /></span>
          <span className="brand__name">Credit Samadhaan</span>
        </div>
        <span className="header__nav">EMI Calculator</span>
      </div>
      <div className="container hero">
        <h1>Loan EMI Calculator</h1>
        <p>Plan your loan with confidence. Adjust the amount, interest rate and tenure to see your monthly EMI and total interest instantly.</p>
      </div>
    </header>
  );
}
