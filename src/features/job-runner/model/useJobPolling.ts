import { useState, useEffect, useRef } from 'react';
import { createJob, getJob } from '../../../entities/job/api/jobApi';
import type { JobRunnerState } from './types';

const POLL_INTERVAL_MS = 1500;

const INITIAL_STATE: JobRunnerState = {
  status: 'queued',
  progress: 0,
  result: null,
  error: null,
};

const TERMINAL_STATUSES = new Set(['done', 'failed']);

export function useJobPolling(option: string, value: number): JobRunnerState {
  const [state, setState] = useState<JobRunnerState>(INITIAL_STATE);
  const optionRef = useRef(option);
  const valueRef = useRef(value);

  useEffect(() => {
    let timerId: ReturnType<typeof setInterval> | null = null;
    let cancelled = false;

    async function start() {
      try {
        const job = await createJob({ option: optionRef.current, value: valueRef.current });
        if (cancelled) return;

        timerId = setInterval(async () => {
          try {
            const updated = await getJob(job.id);
            if (!cancelled) {
              setState({
                status: updated.status,
                progress: updated.progress,
                result: updated.result,
                error: null,
              });
              if (TERMINAL_STATUSES.has(updated.status) && timerId !== null) {
                clearInterval(timerId);
              }
            }
          } catch {
            if (!cancelled && timerId !== null) clearInterval(timerId);
            setState((prev) => ({ ...prev, status: 'failed', error: 'Polling error' }));
          }
        }, POLL_INTERVAL_MS);
      } catch (err) {
        if (!cancelled) {
          setState((prev) => ({ ...prev, status: 'failed', error: String(err) }));
        }
      }
    }

    void start();

    return () => {
      cancelled = true;
      if (timerId !== null) clearInterval(timerId);
    };
  }, []);

  return state;
}
