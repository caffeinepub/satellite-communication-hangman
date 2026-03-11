import React from 'react';
import { loadLeaderboard } from '@/utils/leaderboard';
import { Trophy, Star, Flame, ArrowLeft, Medal } from 'lucide-react';
import EarthOrbitalRing from '@/components/EarthOrbitalRing';

interface LeaderboardScreenProps {
  onBack: () => void;
}

const rankColors = [
  'text-space-amber',
  'text-foreground/70',
  'text-space-amber/60',
];

const rankIcons = ['🥇', '🥈', '🥉'];

const LeaderboardScreen: React.FC<LeaderboardScreenProps> = ({ onBack }) => {
  const entries = loadLeaderboard();

  return (
    <div className="min-h-screen flex flex-col relative" style={{ zIndex: 1 }}>
      {/* Header */}
      <header className="flex items-center justify-between px-4 md:px-8 py-4 border-b border-border/50">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-muted-foreground hover:text-space-cyan transition-colors font-exo text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Menu
        </button>
        <div className="flex items-center gap-3">
          <EarthOrbitalRing />
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center px-4 py-8 max-w-2xl mx-auto w-full">
        {/* Title */}
        <div className="text-center mb-8 animate-slide-down">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Trophy className="w-8 h-8 text-space-amber" fill="currentColor" />
            <h1 className="font-orbitron font-bold text-3xl md:text-4xl text-space-amber text-glow-amber">
              Leaderboard
            </h1>
            <Trophy className="w-8 h-8 text-space-amber" fill="currentColor" />
          </div>
          <p className="font-exo text-muted-foreground text-sm">Top satellite communication experts</p>
        </div>

        {entries.length === 0 ? (
          <div className="text-center py-16 animate-fade-in">
            <Medal className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-30" />
            <p className="font-exo text-muted-foreground text-lg">No scores yet.</p>
            <p className="font-exo text-muted-foreground text-sm mt-1">Play a game and save your score to appear here!</p>
          </div>
        ) : (
          <div className="w-full space-y-2 animate-fade-in">
            {entries.map((entry, index) => (
              <div
                key={`${entry.name}-${entry.timestamp}`}
                className={`
                  flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-lg border
                  bg-space-surface transition-all duration-200
                  ${index === 0 ? 'border-space-amber/40 shadow-glow-amber' :
                    index === 1 ? 'border-border/60' :
                    index === 2 ? 'border-space-amber/20' :
                    'border-border/30'}
                `}
              >
                {/* Rank */}
                <div className="w-8 text-center flex-shrink-0">
                  {index < 3 ? (
                    <span className="text-xl">{rankIcons[index]}</span>
                  ) : (
                    <span className={`font-orbitron font-bold text-sm ${rankColors[index] || 'text-muted-foreground'}`}>
                      #{index + 1}
                    </span>
                  )}
                </div>

                {/* Name */}
                <div className="flex-1 min-w-0">
                  <p className={`font-exo font-semibold truncate ${index === 0 ? 'text-space-amber' : 'text-foreground'}`}>
                    {entry.name}
                  </p>
                  <p className="text-xs text-muted-foreground font-exo">
                    {entry.wordsCompleted} words · {new Date(entry.timestamp).toLocaleDateString()}
                  </p>
                </div>

                {/* Score */}
                <div className="flex items-center gap-1 flex-shrink-0">
                  <Star className="w-3.5 h-3.5 text-space-amber" fill="currentColor" />
                  <span className="font-orbitron font-bold text-space-amber text-sm md:text-base">
                    {entry.score.toLocaleString()}
                  </span>
                </div>

                {/* Streak */}
                <div className="flex items-center gap-1 flex-shrink-0">
                  <Flame className="w-3.5 h-3.5 text-space-red" fill="currentColor" />
                  <span className="font-orbitron font-bold text-space-red text-sm">
                    {entry.streak}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default LeaderboardScreen;
