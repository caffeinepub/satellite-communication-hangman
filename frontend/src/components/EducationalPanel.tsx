import React from 'react';
import { WordEntry } from '@/data/wordDatabase';
import { BookOpen, Globe, Zap, X } from 'lucide-react';

interface EducationalPanelProps {
  wordEntry: WordEntry;
  won: boolean;
  randomFact: string;
  onClose: () => void;
}

const EducationalPanel: React.FC<EducationalPanelProps> = ({
  wordEntry,
  won,
  randomFact,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'oklch(0.07 0.015 250 / 0.85)' }}>
      <div
        className="bg-space-surface border rounded-lg max-w-lg w-full max-h-[90vh] overflow-y-auto animate-slide-up"
        style={{ borderColor: won ? 'oklch(0.78 0.18 195 / 0.5)' : 'oklch(0.60 0.22 25 / 0.5)' }}
      >
        {/* Header */}
        <div
          className="p-4 border-b flex items-center justify-between"
          style={{ borderColor: won ? 'oklch(0.78 0.18 195 / 0.2)' : 'oklch(0.60 0.22 25 / 0.2)' }}
        >
          <div>
            <div className={`text-xs font-exo font-semibold uppercase tracking-widest mb-1 ${won ? 'text-space-cyan' : 'text-space-red'}`}>
              {won ? '🎉 Correct!' : '💡 The word was'}
            </div>
            <h2 className={`font-orbitron font-bold text-2xl md:text-3xl ${won ? 'text-space-cyan text-glow-cyan' : 'text-space-red'}`}>
              {wordEntry.word}
            </h2>
            <span className={`text-xs font-exo px-2 py-0.5 rounded-full border mt-1 inline-block
              ${wordEntry.difficulty === 'Easy' ? 'border-space-cyan/50 text-space-cyan' :
                wordEntry.difficulty === 'Medium' ? 'border-space-amber/50 text-space-amber' :
                'border-space-red/50 text-space-red'}`}>
              {wordEntry.difficulty}
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 space-y-4">
          {/* Definition */}
          <div className="bg-space-surface-2 rounded-lg p-3 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="w-4 h-4 text-space-cyan" />
              <span className="font-exo font-semibold text-space-cyan text-sm uppercase tracking-wide">Definition</span>
            </div>
            <p className="font-exo text-sm text-foreground/90 leading-relaxed">
              {wordEntry.definition}
            </p>
          </div>

          {/* Real-world relevance */}
          <div className="bg-space-surface-2 rounded-lg p-3 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Globe className="w-4 h-4 text-space-amber" />
              <span className="font-exo font-semibold text-space-amber text-sm uppercase tracking-wide">Real-World Application</span>
            </div>
            <p className="font-exo text-sm text-foreground/90 leading-relaxed">
              {wordEntry.realWorldRelevance}
            </p>
          </div>

          {/* Random fact */}
          <div className="bg-space-cyan/5 rounded-lg p-3 border border-space-cyan/20">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-space-cyan" />
              <span className="font-exo font-semibold text-space-cyan text-sm uppercase tracking-wide">Satellite Fact</span>
            </div>
            <p className="font-exo text-sm text-foreground/80 leading-relaxed italic">
              {randomFact}
            </p>
          </div>
        </div>

        {/* Continue button */}
        <div className="p-4 pt-0">
          <button
            onClick={onClose}
            className={`
              w-full py-3 rounded font-orbitron font-bold text-sm uppercase tracking-wider
              transition-all duration-200 border-2
              ${won
                ? 'bg-space-cyan/20 border-space-cyan text-space-cyan hover:bg-space-cyan/30 shadow-glow-cyan'
                : 'bg-space-surface border-border text-foreground hover:border-space-cyan hover:text-space-cyan'
              }
            `}
          >
            Continue →
          </button>
        </div>
      </div>
    </div>
  );
};

export default EducationalPanel;
