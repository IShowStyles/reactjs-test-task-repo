import { useEffect } from 'react';
import { useJobWebSocket } from '../model/useJobWebSocket';
import { CircularProgress } from './CircularProgress';
import { TestimonialCard } from './TestimonialCard';
import { JobResult } from './JobResult';
import { Button } from '../../../shared/ui/Button/Button';
import type { JobRunnerState } from '../model/types';
import './JobRunner.css';

interface JobRunnerProps {
  option: string;
  value: number;
  onReset: () => void;
  onLaunch: () => void;
}

function ProcessingScreen({ state, onReset }: {
  state: JobRunnerState;
  onReset: () => void;
}) {
  if (state.status === 'done' && state.result !== null) {
    return <JobResult result={state.result} onReset={onReset} />;
  }

  if (state.status === 'failed') {
    return (
      <div className="job-runner__error">
        <p>{state.error ?? 'Job failed. Please try again.'}</p>
        <Button variant="ghost" fullWidth onClick={onReset}>Reset</Button>
      </div>
    );
  }

  return (
    <div className="job-running">
      <div className="job-running__top">
        <CircularProgress value={state.progress} />
        <h2 className="job-running__title">Creating something good for you…</h2>
        <p className="job-running__subtitle">
          This will only take a moment — your item is almost ready.
        </p>
      </div>
      <TestimonialCard />
    </div>
  );
}

export function JobRunner({ option, value, onReset, onLaunch }: JobRunnerProps) {
  const state = useJobWebSocket(option, value);

  useEffect(() => {
    onLaunch();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <ProcessingScreen state={state} onReset={onReset} />;
}
