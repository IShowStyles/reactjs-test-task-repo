import './CircularProgress.css';

interface CircularProgressProps {
  value: number | null;
}

const CX = 110;
const CY = 110;
const R = 96;
const STROKE_W = 11;
const CIRCUMFERENCE = 2 * Math.PI * R; // 603.19

export function CircularProgress({ value }: CircularProgressProps) {
  const isDeterminate = value !== null;
  const offset = isDeterminate ? CIRCUMFERENCE * (1 - value / 100) : 0;

  return (
    <svg
      className="circular-progress"
      viewBox="0 0 220 220"
      width="220"
      height="220"
      aria-label={isDeterminate ? `${value}% complete` : 'Loading'}
      role="progressbar"
      aria-valuenow={isDeterminate ? value : undefined}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      {/* Track */}
      <circle
        cx={CX}
        cy={CY}
        r={R}
        fill="none"
        stroke="#ebebf0"
        strokeWidth={STROKE_W}
      />

      {isDeterminate ? (
        /* Determinate arc */
        <circle
          className="circular-progress__arc"
          cx={CX}
          cy={CY}
          r={R}
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth={STROKE_W}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${CX} ${CY})`}
        />
      ) : (
        /* Indeterminate spinning arc */
        <g className="circular-progress__spin">
          <circle
            cx={CX}
            cy={CY}
            r={R}
            fill="none"
            stroke="var(--color-primary)"
            strokeWidth={STROKE_W}
            strokeLinecap="round"
            strokeDasharray="160 443"
            transform={`rotate(-90 ${CX} ${CY})`}
          />
        </g>
      )}

      {/* Percentage label */}
      {isDeterminate && (
        <text
          x={CX}
          y={CY + 14}
          textAnchor="middle"
          className="circular-progress__label"
        >
          {value}%
        </text>
      )}
    </svg>
  );
}
