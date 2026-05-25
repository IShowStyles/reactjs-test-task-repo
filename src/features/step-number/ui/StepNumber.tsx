import { useState } from 'react';
import { useStepNumber } from '../model/useStepNumber';
import { UnitToggle } from './UnitToggle';
import { BigNumberInput } from './BigNumberInput';
import { InfoCard } from './InfoCard';
import { Button } from '../../../shared/ui/Button/Button';
import './StepNumber.css';

interface StepNumberProps {
  initialValue?: number;
  onContinue: (value: number) => void;
}

export function StepNumber({ initialValue = 0, onContinue }: StepNumberProps) {
  const { value, unit, min, max, suffix, isEmpty, isInRange, isValid, onChange, onUnitChange } =
    useStepNumber(initialValue);
  const [touched, setTouched] = useState(false);

  const showError = touched && !isEmpty && !isInRange;

  function handleChange(v: number) {
    setTouched(true);
    onChange(v);
  }

  function handleContinue() {
    setTouched(true);
    if (isValid) onContinue(value);
  }

  const hint =
    unit === 'kg' ? (
      <>
        Please enter a value from{' '}
        <strong>{min}&nbsp;{suffix}</strong> to{' '}
        <strong>{max}&nbsp;{suffix}</strong>
      </>
    ) : (
      <>
        Please enter a value between{' '}
        <strong>{min}&nbsp;{suffix}</strong> and{' '}
        <strong>{max}&nbsp;{suffix}</strong>
      </>
    );

  return (
    <div className="step-number">
      <div className="step-number__body">
        <h1 className="step-number__title">
          {touched ? (
            <>What is your <span className="step-number__highlight">goal</span> weight?</>
          ) : (
            'What is your weight?'
          )}
        </h1>

        <div className="step-number__toggle-wrap">
          <UnitToggle value={unit} onChange={onUnitChange} />
        </div>

        <div className="step-number__input-wrap">
          <BigNumberInput
            value={value}
            suffix={suffix}
            hasError={showError}
            onChange={handleChange}
          />
        </div>

        <p className={`step-number__hint${showError ? ' step-number__hint--error' : ''}`}>
          {hint}
        </p>

        {isValid && (
          <InfoCard
            icon="⚖️"
            title="Goal: Lose 5% of your weight"
            description="Even small, steady changes can make a meaningful difference. We'll support you with a balanced plan to help you feel lighter, healthier, and more confident over time."
          />
        )}
      </div>

      <div className="step-number__footer">
        <Button fullWidth disabled={!isValid} onClick={handleContinue}>
          Continue
        </Button>
      </div>
    </div>
  );
}
