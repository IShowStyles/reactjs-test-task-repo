import { WIZARD_OPTIONS } from '../constants/options';
import { OptionCard } from './OptionCard';
import './StepSelect.css';

interface StepSelectProps {
  onContinue: (option: string) => void;
}

export function StepSelect({ onContinue }: StepSelectProps) {
  return (
    <>
      <h1 className="step-select__title step-select__title--first">What is your main wish?</h1>
      <ul className="step-select__list" role="list">
        {WIZARD_OPTIONS.map((option) => (
          <li key={option.id}>
            <OptionCard
              option={option}
              isSelected={false}
              onSelect={onContinue}
            />
          </li>
        ))}
      </ul>
    </>
  );
}
