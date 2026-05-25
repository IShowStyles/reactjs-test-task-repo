import type { ReactNode } from 'react';
import { WizardHeader } from './WizardHeader';
import './WizardShell.css';

interface WizardShellProps {
  step: number;
  totalSteps: number;
  onBack: () => void;
  children: ReactNode;
  showHeader?: boolean;
}

export function WizardShell({ step, totalSteps, onBack, children, showHeader = true }: WizardShellProps) {
  const progress = Math.max(5, ((step - 1) / totalSteps) * 100);
  const canGoBack = step > 1;
  const isFirstStep = step === 1;

  return (
    <div className="wizard-shell">
      {showHeader && (
        <WizardHeader progress={progress} canGoBack={canGoBack} onBack={onBack} />
      )}
      <main className={isFirstStep ? "wizard-shell__content wizard-shell__content--first" : "wizard-shell__content"}>{children}</main>
    </div>
  );
}
