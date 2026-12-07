// Text input + synchronized slider, with accessible label and inline error.
export default function NumberField({
  id, label, value, onChange, error, prefix, suffix, hint, slider, extra,
}) {
  const num = Number(value);
  const sliderValue = Number.isFinite(num) && value !== ''
    ? Math.min(slider.max, Math.max(slider.min, num))
    : slider.min;

  return (
    <div className="field">
      <div className="field__top">
        <label htmlFor={id}>{label}</label>
        {extra}
      </div>
      <div className={`input ${error ? 'input--error' : ''}`}>
        {prefix && <span className="input__affix">{prefix}</span>}
        <input
          id={id}
          type="text"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        />
        {suffix && <span className="input__affix">{suffix}</span>}
      </div>
      {error ? (
        <p id={`${id}-error`} className="field__error" role="alert">{error}</p>
      ) : (
        hint && <p id={`${id}-hint`} className="field__hint">{hint}</p>
      )}
      <input
        type="range"
        className="slider"
        aria-label={`${label} slider`}
        min={slider.min}
        max={slider.max}
        step={slider.step}
        value={sliderValue}
        onChange={(e) => onChange(e.target.value)}
        style={{ '--fill': `${((sliderValue - slider.min) / (slider.max - slider.min)) * 100}%` }}
      />
      <div className="slider__range"><span>{slider.minLabel}</span><span>{slider.maxLabel}</span></div>
    </div>
  );
}
