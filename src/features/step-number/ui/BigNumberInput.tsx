import type { ChangeEvent } from 'react';
import './BigNumberInput.css';

interface BigNumberInputProps {
  value: number;
  suffix: string;
  hasError: boolean;
  onChange: (v: number) => void;
}

export function BigNumberInput({ value, suffix, hasError, onChange }: BigNumberInputProps) {
  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    onChange(Number(e.target.value));
  }

  return (
    <div className={`big-number-input${hasError ? ' big-number-input--error' : ''}`}>
      <input
        className="big-number-input__field"
        type="number"
        value={value === 0 ? '' : value}
        onChange={handleChange}
        placeholder="Weight"
        aria-label="Weight value"
        aria-invalid={hasError}
      />
      <span className="big-number-input__suffix">{suffix}</span>
    </div>
  );
}
