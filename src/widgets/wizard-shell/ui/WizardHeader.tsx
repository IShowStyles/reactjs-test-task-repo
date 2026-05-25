import { ProgressBar } from '../../../shared/ui/ProgressBar/ProgressBar';
import './WizardHeader.css';

interface WizardHeaderProps {
  progress: number;
  canGoBack: boolean;
  onBack: () => void;
}

export function WizardHeader({ progress, canGoBack, onBack }: WizardHeaderProps) {
  return (
    <header className="wizard-header">
      <div className="wizard-header__progress">
      <button
        type="button"
        className="wizard-header__back-btn"
        onClick={onBack}
        disabled={!canGoBack}
        aria-label="Go back"
      >
        <img src="/assets/svg/back-btn.svg" alt="back btn" />
      </button>
        <ProgressBar value={progress} />
      </div>
    </header>
  );
}
