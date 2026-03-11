import React from 'react';

interface HangmanFigureProps {
  wrongAttempts: number;
}

const HangmanFigure: React.FC<HangmanFigureProps> = ({ wrongAttempts }) => {
  const strokeColor = 'oklch(0.78 0.18 195)';
  const gallowsColor = 'oklch(0.55 0.04 245)';
  const bodyColor = wrongAttempts >= 6 ? 'oklch(0.60 0.22 25)' : 'oklch(0.78 0.18 195)';

  return (
    <div className="flex items-center justify-center">
      <svg
        viewBox="0 0 200 220"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-[180px] md:max-w-[200px]"
        style={{ filter: wrongAttempts >= 6 ? 'drop-shadow(0 0 8px oklch(0.60 0.22 25 / 0.5))' : 'drop-shadow(0 0 6px oklch(0.78 0.18 195 / 0.3))' }}
      >
        {/* Gallows - always visible */}
        {/* Base */}
        <line x1="20" y1="210" x2="180" y2="210" stroke={gallowsColor} strokeWidth="4" strokeLinecap="round" />
        {/* Vertical pole */}
        <line x1="60" y1="210" x2="60" y2="20" stroke={gallowsColor} strokeWidth="4" strokeLinecap="round" />
        {/* Horizontal beam */}
        <line x1="60" y1="20" x2="140" y2="20" stroke={gallowsColor} strokeWidth="4" strokeLinecap="round" />
        {/* Rope */}
        <line x1="140" y1="20" x2="140" y2="45" stroke={gallowsColor} strokeWidth="3" strokeLinecap="round" />
        {/* Support brace */}
        <line x1="60" y1="50" x2="90" y2="20" stroke={gallowsColor} strokeWidth="3" strokeLinecap="round" />

        {/* Head */}
        {wrongAttempts >= 1 && (
          <circle
            cx="140" cy="60" r="16"
            fill="none"
            stroke={bodyColor}
            strokeWidth="3"
            className="hangman-line"
            style={{ strokeDasharray: 120, strokeDashoffset: 120, animation: 'draw-line 0.4s ease-out forwards' }}
          />
        )}

        {/* Body */}
        {wrongAttempts >= 2 && (
          <line
            x1="140" y1="76" x2="140" y2="130"
            stroke={bodyColor}
            strokeWidth="3"
            strokeLinecap="round"
            className="hangman-line"
          />
        )}

        {/* Left arm */}
        {wrongAttempts >= 3 && (
          <line
            x1="140" y1="90" x2="110" y2="115"
            stroke={bodyColor}
            strokeWidth="3"
            strokeLinecap="round"
            className="hangman-line"
          />
        )}

        {/* Right arm */}
        {wrongAttempts >= 4 && (
          <line
            x1="140" y1="90" x2="170" y2="115"
            stroke={bodyColor}
            strokeWidth="3"
            strokeLinecap="round"
            className="hangman-line"
          />
        )}

        {/* Left leg */}
        {wrongAttempts >= 5 && (
          <line
            x1="140" y1="130" x2="110" y2="165"
            stroke={bodyColor}
            strokeWidth="3"
            strokeLinecap="round"
            className="hangman-line"
          />
        )}

        {/* Right leg */}
        {wrongAttempts >= 6 && (
          <line
            x1="140" y1="130" x2="170" y2="165"
            stroke={bodyColor}
            strokeWidth="3"
            strokeLinecap="round"
            className="hangman-line"
          />
        )}

        {/* Face details when lost */}
        {wrongAttempts >= 6 && (
          <>
            <line x1="134" y1="55" x2="138" y2="59" stroke={bodyColor} strokeWidth="2" strokeLinecap="round" />
            <line x1="138" y1="55" x2="134" y2="59" stroke={bodyColor} strokeWidth="2" strokeLinecap="round" />
            <line x1="142" y1="55" x2="146" y2="59" stroke={bodyColor} strokeWidth="2" strokeLinecap="round" />
            <line x1="146" y1="55" x2="142" y2="59" stroke={bodyColor} strokeWidth="2" strokeLinecap="round" />
            <path d="M 133 67 Q 140 63 147 67" fill="none" stroke={bodyColor} strokeWidth="2" strokeLinecap="round" />
          </>
        )}

        {/* Happy face when won */}
        {wrongAttempts < 6 && wrongAttempts >= 1 && (
          <>
            <circle cx="135" cy="57" r="2" fill={strokeColor} />
            <circle cx="145" cy="57" r="2" fill={strokeColor} />
          </>
        )}

        {/* Wrong attempts counter */}
        <text x="10" y="200" fill={gallowsColor} fontSize="11" fontFamily="monospace">
          {wrongAttempts}/6
        </text>
      </svg>
    </div>
  );
};

export default HangmanFigure;
