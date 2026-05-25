import { apiFetch } from '../../../shared/lib/http';
import type { Job, CreateJobPayload } from '../model/types';

export function createJob(payload: CreateJobPayload): Promise<Job> {
  return apiFetch<Job>('/jobs', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function getJob(id: string): Promise<Job> {
  return apiFetch<Job>(`/jobs/${id}`);
}
