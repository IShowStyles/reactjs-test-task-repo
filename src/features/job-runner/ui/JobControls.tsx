import { Button } from '../../../shared/ui/Button/Button';
import type { TransportMode } from '../model/types';
import './JobControls.css';

interface JobControlsProps {
  onSelect: (mode: TransportMode) => void;
}

export function JobControls({ onSelect }: JobControlsProps) {
  return (
    <>
      <h1 className="job-controls__title">Launch your job</h1>
      <p className="job-controls__subtitle">
        Choose a transport method to process your request
      </p>
      <div className="job-controls__buttons">
        <Button fullWidth onClick={() => onSelect('ws')}>
          WebSocket
          <span className="job-controls__badge job-controls__badge--ws">Real-time</span>
        </Button>
        <Button fullWidth variant="ghost" onClick={() => onSelect('http')}>
          HTTP Polling
          <span className="job-controls__badge job-controls__badge--http">Polling</span>
        </Button>
      </div>
    </>
  );


  
}
