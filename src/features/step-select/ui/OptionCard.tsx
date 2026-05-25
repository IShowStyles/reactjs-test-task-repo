import type { WizardOption } from '../constants/options';
import './OptionCard.css';

interface OptionCardProps {
  option: WizardOption;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export function OptionCard({ option, isSelected, onSelect }: OptionCardProps) {
  return (
    <button
      type="button"
      className={`option-card${isSelected ? ' option-card--selected' : ''}`}
      onClick={() => onSelect(option.id)}
      aria-pressed={isSelected}
    >
      <span className="option-card__emoji" role="img" aria-label={option.label}>
        {option.emoji}
      </span>
      <span className="option-card__label">{option.label}</span>
    </button>
  );
}
