import { Button } from '../../../shared/ui/Button/Button';
import type { JobResult as JobResultType } from '../../../entities/job/model/types';
import './JobResult.css';

interface JobResultProps {
  result: JobResultType;
  onReset: () => void;
}

export function JobResult({ result, onReset }: JobResultProps) {
  return (
    <>
      <div className="job-result">
        <div className="job-result__badge">✓ Done</div>
        <p className="job-result__summary">{result.summary}</p>
        <p className="job-result__value">
          Processed value: <strong>{result.processedValue}</strong>
        </p>
        <p className="job-result__steps-heading">Pipeline steps</p>
        <ul className="job-result__steps">
          {result.steps.map((step) => (
            <li key={step} className="job-result__step">
              <span className="job-result__step-dot" aria-hidden="true" />
              {step}
            </li>
          ))}
        </ul>
      </div>
      <Button fullWidth variant="ghost" onClick={onReset}>
        Reset
      </Button>
    </>
  );
}
