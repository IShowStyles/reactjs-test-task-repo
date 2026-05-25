import { useState, useEffect, useRef } from 'react';
import { createJob } from '../../../entities/job/api/jobApi';
import { createWebSocket } from '../../../shared/lib/ws';
import type { JobRunnerState } from './types';

const INITIAL_STATE: JobRunnerState = {
  status: 'queued',
  progress: 0,
  result: null,
  error: null,
};

export function useJobWebSocket(option: string, value: number): JobRunnerState {
  const [state, setState] = useState<JobRunnerState>(INITIAL_STATE);
  const optionRef = useRef(option);
  const valueRef = useRef(value);

  useEffect(() => {
    let ws: WebSocket | null = null;
    let cancelled = false;

    async function start() {
      try {
        const job = await createJob({ option: optionRef.current, value: valueRef.current });
        if (cancelled) return;

        ws = createWebSocket(`/ws/jobs/${job.id}`);

        ws.onmessage = (event: MessageEvent<string>) => {
          const data = JSON.parse(event.data) as Partial<JobRunnerState>;
          setState((prev) => ({ ...prev, ...data }));
        };

        ws.onerror = () => {
          if (!cancelled) {
            setState((prev) => ({ ...prev, status: 'failed', error: 'Connection error' }));
          }
        };
      } catch (err) {
        if (!cancelled) {
          setState((prev) => ({ ...prev, status: 'failed', error: String(err) }));
        }
      }
    }

    void start();

    return () => {
      cancelled = true;
      ws?.close();
    };
  }, []);

  return state;
}
