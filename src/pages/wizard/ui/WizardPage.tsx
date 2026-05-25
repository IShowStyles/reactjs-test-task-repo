import { useState } from 'react';
import { WizardShell } from '../../../widgets/wizard-shell/ui/WizardShell';
import { StepSelect } from '../../../features/step-select/ui/StepSelect';
import { StepNumber } from '../../../features/step-number/ui/StepNumber';
import { JobRunner } from '../../../features/job-runner/ui/JobRunner';

type Step = 1 | 2 | 3;
const TOTAL_STEPS = 3;

export default function WizardPage() {
  const [step, setStep] = useState<Step>(1);
  const [selectedOption, setSelectedOption] = useState('');
  const [numberValue, setNumberValue] = useState(0);
  const [jobLaunched, setJobLaunched] = useState(false);

  function handleBack() {
    setStep((prev) => Math.max(1, prev - 1) as Step);
  }

  function handleStep1Continue(option: string) {
    setSelectedOption(option);
    setStep(2);
  }

  function handleStep2Continue(value: number) {
    setNumberValue(value);
    setStep(3);
  }

  function handleReset() {
    setStep(1);
    setSelectedOption('');
    setNumberValue(0);
    setJobLaunched(false);
  }

  return (
    <WizardShell
      step={step}
      totalSteps={TOTAL_STEPS}
      onBack={handleBack}
      showHeader={!jobLaunched}
    >
      {step === 1 && (
        <StepSelect onContinue={handleStep1Continue} />
      )}
      {step === 2 && (
        <StepNumber initialValue={numberValue} onContinue={handleStep2Continue} />
      )}
      {step === 3 && (
        <JobRunner
          option={selectedOption}
          value={numberValue}
          onReset={handleReset}
          onLaunch={() => setJobLaunched(true)}
        />
      )}
    </WizardShell>
  );
}
