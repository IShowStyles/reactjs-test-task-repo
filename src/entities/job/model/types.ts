export type JobStatus = 'queued' | 'processing' | 'done' | 'failed';

export interface JobResult {
  summary: string;
  processedValue: number;
  steps: string[];
}

export interface Job {
  id: string;
  status: JobStatus;
  progress: number;
  result: JobResult | null;
  createdAt: number;
}

export interface CreateJobPayload {
  option: string;
  value: number;
}
