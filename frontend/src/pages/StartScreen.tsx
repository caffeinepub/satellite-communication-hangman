import React from 'react';
import DifficultySelector from '@/components/DifficultySelector';
import MuteToggle from '@/components/MuteToggle';
import EarthOrbitalRing from '@/components/EarthOrbitalRing';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Trophy, Satellite, Zap } from 'lucide-react';

interface StartScreenProps {
  difficulty: 'Easy' | 'Medium' | 'Hard';
  timerEnabled: boolean;
  onDifficultyChange: (d: 'Easy' | 'Medium' | 'Hard') => void;
  onTimerToggle: (v: boolean) => void;
  onStart: () => void;
  onLeaderboard: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({
  difficulty,
  timerEnabled,
  onDifficultyChange,
  onTimerToggle,
  onStart,
  onLeaderboard,
}) => {
  return (
    <div className="min-h-screen flex flex-col relative" style={{ zIndex: 1 }}>
      {/* Top bar */}
      <header className="flex items-center justify-between px-4 md:px-8 py-4">
        <div className="flex items-center gap-2">
          <EarthOrbitalRing />
        </div>
        <div className="flex items-center gap-2">
          <MuteToggle />
          <button
            onClick={onLeaderboard}
            className="flex items-center gap-2 px-3 py-2 rounded border border-border text-muted-foreground hover:text-space-amber hover:border-space-amber/50 transition-all duration-200 font-exo text-sm"
          >
            <Trophy className="w-4 h-4" />
            <span className="hidden sm:inline">Leaderboard</span>
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8 text-center">
        {/* Title */}
        <div className="mb-8 animate-slide-down">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Satellite className="w-8 h-8 text-space-cyan animate-pulse-glow" />
            <h1 className="font-orbitron font-black text-3xl sm:text-4xl md:text-5xl text-space-cyan text-glow-cyan leading-tight">
              SATCOMM
            </h1>
            <Satellite className="w-8 h-8 text-space-cyan animate-pulse-glow" style={{ transform: 'scaleX(-1)' }} />
          </div>
          <h2 className="font-orbitron font-bold text-xl sm:text-2xl text-foreground/80 tracking-widest uppercase">
            Hangman
          </h2>
          <p className="font-exo text-muted-foreground text-sm md:text-base mt-3 max-w-md mx-auto leading-relaxed">
            Master satellite communication terminology through interactive gameplay.
            Learn key concepts from orbit mechanics to signal propagation.
          </p>
        </div>

        {/* Settings card */}
        <div className="bg-space-surface border border-border rounded-xl p-6 md:p-8 max-w-md w-full space-y-6 animate-slide-up shadow-lg">
          {/* Difficulty */}
          <div className="space-y-3">
            <label className="font-exo font-semibold text-sm uppercase tracking-widest text-muted-foreground">
              Difficulty
            </label>
            <DifficultySelector selected={difficulty} onChange={onDifficultyChange} />
            <p className="text-xs text-muted-foreground font-exo">
              {difficulty === 'Easy' && '15 basic terms · Perfect for beginners'}
              {difficulty === 'Medium' && '15 intermediate terms · For ECE students'}
              {difficulty === 'Hard' && '15 advanced terms · Expert level challenge'}
            </p>
          </div>

          {/* Timer mode */}
          <div className="flex items-center justify-between py-2 border-t border-border">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-space-amber" />
              <div>
                <Label htmlFor="timer-toggle" className="font-exo font-semibold text-sm cursor-pointer">
                  Timer Mode
                </Label>
                <p className="text-xs text-muted-foreground font-exo">30 seconds per word</p>
              </div>
            </div>
            <Switch
              id="timer-toggle"
              checked={timerEnabled}
              onCheckedChange={onTimerToggle}
            />
          </div>

          {/* Start button */}
          <button
            onClick={onStart}
            className="w-full py-4 rounded-lg font-orbitron font-bold text-base uppercase tracking-widest
              bg-space-cyan/20 border-2 border-space-cyan text-space-cyan
              hover:bg-space-cyan/30 hover:shadow-glow-cyan
              active:scale-[0.98] transition-all duration-200"
          >
            Launch Mission →
          </button>
        </div>

        {/* Feature highlights */}
        <div className="grid grid-cols-3 gap-3 md:gap-4 mt-8 max-w-md w-full animate-fade-in">
          {[
            { icon: '🛰️', label: '45+ Terms' },
            { icon: '📡', label: 'Learn & Play' },
            { icon: '🏆', label: 'Leaderboard' },
          ].map(({ icon, label }) => (
            <div key={label} className="bg-space-surface/50 border border-border/50 rounded-lg p-3 text-center">
              <div className="text-2xl mb-1">{icon}</div>
              <div className="font-exo text-xs text-muted-foreground">{label}</div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default StartScreen;
