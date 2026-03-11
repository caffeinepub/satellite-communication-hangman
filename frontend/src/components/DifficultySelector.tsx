import React from 'react';

interface DifficultySelectorProps {
  selected: 'Easy' | 'Medium' | 'Hard';
  onChange: (difficulty: 'Easy' | 'Medium' | 'Hard') => void;
}

const difficulties: Array<{ value: 'Easy' | 'Medium' | 'Hard'; label: string; color: string; glow: string }> = [
  { value: 'Easy', label: 'Easy', color: 'border-space-cyan text-space-cyan bg-space-cyan/10', glow: 'shadow-glow-cyan' },
  { value: 'Medium', label: 'Medium', color: 'border-space-amber text-space-amber bg-space-amber/10', glow: 'shadow-glow-amber' },
  { value: 'Hard', label: 'Hard', color: 'border-space-red text-space-red bg-space-red/10', glow: 'shadow-glow-red' },
];

const DifficultySelector: React.FC<DifficultySelectorProps> = ({ selected, onChange }) => {
  return (
    <div className="flex gap-2 md:gap-3">
      {difficulties.map(({ value, label, color, glow }) => (
        <button
          key={value}
          onClick={() => onChange(value)}
          className={`
            px-3 md:px-5 py-2 rounded font-exo font-semibold text-sm md:text-base
            border-2 transition-all duration-200
            ${selected === value
              ? `${color} ${glow}`
              : 'border-border text-muted-foreground bg-space-surface hover:border-border/80 hover:text-foreground'
            }
          `}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

export default DifficultySelector;
