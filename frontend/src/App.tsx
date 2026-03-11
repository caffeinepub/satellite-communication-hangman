import React, { useState } from 'react';
import StarfieldBackground from '@/components/StarfieldBackground';
import StartScreen from '@/pages/StartScreen';
import HangmanGame from '@/pages/HangmanGame';
import LeaderboardScreen from '@/pages/LeaderboardScreen';

type Screen = 'start' | 'game' | 'leaderboard';

const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>('start');
  const [difficulty, setDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Easy');
  const [timerEnabled, setTimerEnabled] = useState(false);

  return (
    <div className="relative min-h-screen bg-space-darker">
      <StarfieldBackground />
      <div className="relative" style={{ zIndex: 1 }}>
        {screen === 'start' && (
          <StartScreen
            difficulty={difficulty}
            timerEnabled={timerEnabled}
            onDifficultyChange={setDifficulty}
            onTimerToggle={setTimerEnabled}
            onStart={() => setScreen('game')}
            onLeaderboard={() => setScreen('leaderboard')}
          />
        )}
        {screen === 'game' && (
          <HangmanGame
            initialDifficulty={difficulty}
            timerEnabled={timerEnabled}
            onBack={() => setScreen('start')}
          />
        )}
        {screen === 'leaderboard' && (
          <LeaderboardScreen onBack={() => setScreen('start')} />
        )}
      </div>
    </div>
  );
};

export default App;
