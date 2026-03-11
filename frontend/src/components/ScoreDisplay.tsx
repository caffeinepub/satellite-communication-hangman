import React from 'react';
import { Progress } from '@/components/ui/progress';
import { Flame, Star, BookOpen } from 'lucide-react';

interface ScoreDisplayProps {
  score: number;
  streak: number;
  progress: number;
  wordsCompleted: number;
  totalWords: number;
}

const ScoreDisplay: React.FC<ScoreDisplayProps> = ({
  score,
  streak,
  progress,
  wordsCompleted,
  totalWords,
}) => {
  return (
    <div className="flex flex-wrap items-center gap-3 md:gap-5">
      {/* Score */}
      <div className="flex items-center gap-1.5">
        <Star className="w-4 h-4 text-space-amber" fill="currentColor" />
        <span className="font-orbitron font-bold text-space-amber text-sm md:text-base">{score.toLocaleString()}</span>
      </div>

      {/* Streak */}
      <div className="flex items-center gap-1.5">
        <Flame className={`w-4 h-4 ${streak > 0 ? 'text-space-red' : 'text-muted-foreground'}`} fill={streak > 0 ? 'currentColor' : 'none'} />
        <span className={`font-orbitron font-bold text-sm md:text-base ${streak > 0 ? 'text-space-red' : 'text-muted-foreground'}`}>
          {streak}
        </span>
      </div>

      {/* Progress */}
      <div className="flex items-center gap-2 min-w-[120px] md:min-w-[160px]">
        <BookOpen className="w-4 h-4 text-space-cyan flex-shrink-0" />
        <div className="flex-1">
          <Progress
            value={progress}
            className="h-2"
            style={{
              background: 'oklch(0.22 0.03 245)',
            }}
          />
        </div>
        <span className="text-xs text-muted-foreground font-exo whitespace-nowrap">
          {wordsCompleted}/{totalWords}
        </span>
      </div>
    </div>
  );
};

export default ScoreDisplay;
