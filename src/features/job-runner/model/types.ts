import type { JobStatus, JobResult } from '../../../entities/job/model/types';

export type TransportMode = 'ws' | 'http';

export interface JobRunnerState {
  status: JobStatus;
  progress: number;
  result: JobResult | null;
  error: string | null;
}

export interface RunnerProps {
  option: string;
  value: number;
  onReset: () => void;
}
