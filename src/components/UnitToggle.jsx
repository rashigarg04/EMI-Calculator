export default function UnitToggle({ unit, onChange }) {
  return (
    <div className="toggle" role="group" aria-label="Tenure unit">
      {['years', 'months'].map((u) => (
        <button
          key={u}
          type="button"
          className={unit === u ? 'toggle__btn toggle__btn--active' : 'toggle__btn'}
          aria-pressed={unit === u}
          onClick={() => onChange(u)}
        >
          {u === 'years' ? 'Years' : 'Months'}
        </button>
      ))}
    </div>
  );
}
