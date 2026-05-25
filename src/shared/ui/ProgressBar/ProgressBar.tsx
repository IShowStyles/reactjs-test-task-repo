import './ProgressBar.css';

interface ProgressBarProps {
  /** 0–100 for determinate, null for indeterminate */
  value: number | null;
}

export function ProgressBar({ value }: ProgressBarProps) {
  const indeterminate = value === null;

  return (
    <div
      className="progress-bar"
      role="progressbar"
      aria-valuenow={indeterminate ? undefined : value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={`progress-bar__fill${indeterminate ? ' progress-bar__fill--indeterminate' : ''}`}
        style={indeterminate ? undefined : { width: `${value}%` }}
      />
    </div>
  );
}
