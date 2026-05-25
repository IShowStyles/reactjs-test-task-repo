import { UNIT_MODES, UNIT_CONFIG } from '../constants/unitConfig';
import type { UnitMode } from '../constants/unitConfig';
import './UnitToggle.css';

interface UnitToggleProps {
  value: UnitMode;
  onChange: (u: UnitMode) => void;
}

export function UnitToggle({ value, onChange }: UnitToggleProps) {
  return (
    <div className="unit-toggle" role="group" aria-label="Processing mode">
      {UNIT_MODES.map((mode) => (
        <button
          key={mode}
          type="button"
          className={`unit-toggle__btn${value === mode ? ' unit-toggle__btn--active' : ''}`}
          onClick={() => onChange(mode)}
          aria-pressed={value === mode}
        >
          {UNIT_CONFIG[mode].label}
        </button>
      ))}
    </div>
  );
}
