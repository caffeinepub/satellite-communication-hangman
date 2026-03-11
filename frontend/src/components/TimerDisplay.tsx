import React from 'react';

interface TimerDisplayProps {
  timeRemaining: number;
  isRunning: boolean;
}

const TimerDisplay: React.FC<TimerDisplayProps> = ({ timeRemaining, isRunning }) => {
  const isWarning = timeRemaining <= 10;
  const isCritical = timeRemaining <= 5;
  const progress = (timeRemaining / 30) * 100;

  const circumference = 2 * Math.PI * 20;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative w-14 h-14">
        <svg viewBox="0 0 50 50" className="w-full h-full -rotate-90">
          <circle
            cx="25" cy="25" r="20"
            fill="none"
            stroke="oklch(0.22 0.03 245)"
            strokeWidth="4"
          />
          <circle
            cx="25" cy="25" r="20"
            fill="none"
            stroke={isCritical ? 'oklch(0.60 0.22 25)' : isWarning ? 'oklch(0.78 0.16 55)' : 'oklch(0.78 0.18 195)'}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{ transition: 'stroke-dashoffset 1s linear, stroke 0.3s ease' }}
          />
        </svg>
        <div
          className={`
            absolute inset-0 flex items-center justify-center
            font-orbitron font-bold text-base
            ${isCritical ? 'text-space-red animate-countdown-pulse' : isWarning ? 'text-space-amber' : 'text-space-cyan'}
          `}
        >
          {timeRemaining}
        </div>
      </div>
      <span className="text-xs text-muted-foreground font-exo">
        {isRunning ? 'seconds' : 'paused'}
      </span>
    </div>
  );
};

export default TimerDisplay;
