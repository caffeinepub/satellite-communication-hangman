import React, { useState, useCallback, useEffect, useRef } from 'react';
import { wordDatabase, getWordsByDifficulty, selectRandomWord, WordEntry } from '@/data/wordDatabase';
import { getRandomFact } from '@/data/satelliteFacts';
import { calculateScore, updateStreak, calculateProgress } from '@/utils/scoring';
import { isTopTen, saveScore } from '@/utils/leaderboard';
import { playCorrectTone, playWrongTone, playVictoryJingle, playGameOverSound } from '@/utils/audioFeedback';
import { useGameTimer } from '@/hooks/useGameTimer';

import HangmanFigure from '@/components/HangmanFigure';
import WordDisplay from '@/components/WordDisplay';
import LetterBoard from '@/components/LetterBoard';
import DifficultySelector from '@/components/DifficultySelector';
import HintButton from '@/components/HintButton';
import EducationalPanel from '@/components/EducationalPanel';
import ScoreDisplay from '@/components/ScoreDisplay';
import TimerDisplay from '@/components/TimerDisplay';
import MuteToggle from '@/components/MuteToggle';
import NamePrompt from '@/components/NamePrompt';
import EarthOrbitalRing from '@/components/EarthOrbitalRing';

import { ArrowLeft, RotateCcw, LogOut } from 'lucide-react';

type GameStatus = 'playing' | 'won' | 'lost';

interface HangmanGameProps {
  initialDifficulty: 'Easy' | 'Medium' | 'Hard';
  timerEnabled: boolean;
  onBack: () => void;
}

const MAX_WRONG = 6;

const HangmanGame: React.FC<HangmanGameProps> = ({
  initialDifficulty,
  timerEnabled,
  onBack,
}) => {
  const [difficulty, setDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>(initialDifficulty);
  const [currentWord, setCurrentWord] = useState<WordEntry>(() =>
    selectRandomWord(getWordsByDifficulty(initialDifficulty))
  );
  const [guessedLetters, setGuessedLetters] = useState<Set<string>>(new Set());
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [gameStatus, setGameStatus] = useState<GameStatus>('playing');
  const [hintUsed, setHintUsed] = useState(false);
  const [showEducational, setShowEducational] = useState(false);
  const [randomFact, setRandomFact] = useState('');

  // Session stats
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [completedWords, setCompletedWords] = useState<Set<string>>(new Set());
  const [roundsPlayed, setRoundsPlayed] = useState(0);

  // Leaderboard
  const [showNamePrompt, setShowNamePrompt] = useState(false);

  // Shake animation for wrong guess
  const [shakeBoard, setShakeBoard] = useState(false);

  // Use refs to avoid stale closures in timer callback
  const gameStatusRef = useRef<GameStatus>(gameStatus);
  gameStatusRef.current = gameStatus;

  const wrongAttemptsRef = useRef(wrongAttempts);
  wrongAttemptsRef.current = wrongAttempts;

  const hintUsedRef = useRef(hintUsed);
  hintUsedRef.current = hintUsed;

  const difficultyRef = useRef(difficulty);
  difficultyRef.current = difficulty;

  const currentWordRef = useRef(currentWord);
  currentWordRef.current = currentWord;

  const completedWordsRef = useRef(completedWords);
  completedWordsRef.current = completedWords;

  const scoreRef = useRef(score);
  scoreRef.current = score;

  const streakRef = useRef(streak);
  streakRef.current = streak;

  const timerEnabledRef = useRef(timerEnabled);
  timerEnabledRef.current = timerEnabled;

  // Derived state
  const wordLetters = new Set(currentWord.word.split(''));
  const correctLetters = new Set([...guessedLetters].filter(l => wordLetters.has(l)));
  const totalWords = wordDatabase.length;

  // endRound using refs to avoid stale closure issues
  const endRoundRef = useRef<(won: boolean, timerExpired?: boolean) => void>(() => {});

  const handleTimerExpire = useCallback(() => {
    if (gameStatusRef.current === 'playing') {
      endRoundRef.current(false, true);
    }
  }, []);

  const { timeRemaining, isRunning, startTimer, pauseTimer, resetTimer } = useGameTimer({
    onExpire: handleTimerExpire,
    enabled: timerEnabled,
  });

  const timeRemainingRef = useRef(timeRemaining);
  timeRemainingRef.current = timeRemaining;

  const pauseTimerRef = useRef(pauseTimer);
  pauseTimerRef.current = pauseTimer;

  const endRound = useCallback((won: boolean, timerExpired = false) => {
    pauseTimerRef.current();

    const currentCorrectLetters = new Set(
      [...guessedLetters].filter(l => currentWordRef.current.word.includes(l))
    );

    const roundScore = calculateScore({
      correctGuesses: currentCorrectLetters.size,
      wrongGuesses: wrongAttemptsRef.current + (timerExpired ? 1 : 0),
      hintUsed: hintUsedRef.current,
      won,
      difficulty: difficultyRef.current,
      timeBonus: won && timerEnabledRef.current ? Math.round(timeRemainingRef.current * 3) : 0,
    });

    setGameStatus(won ? 'won' : 'lost');
    setScore(prev => prev + roundScore);
    setStreak(prev => updateStreak(won, prev));
    setRoundsPlayed(prev => prev + 1);

    if (won) {
      setCompletedWords(prev => new Set([...prev, currentWordRef.current.id]));
      playVictoryJingle();
    } else {
      playGameOverSound();
    }

    setRandomFact(getRandomFact());
    setTimeout(() => setShowEducational(true), 600);
  }, [guessedLetters]);

  // Keep endRoundRef in sync
  useEffect(() => {
    endRoundRef.current = endRound;
  }, [endRound]);

  const handleLetterGuess = useCallback((letter: string) => {
    if (gameStatusRef.current !== 'playing' || guessedLetters.has(letter)) return;

    const newGuessed = new Set([...guessedLetters, letter]);
    setGuessedLetters(newGuessed);

    const isCorrect = currentWord.word.includes(letter);

    if (isCorrect) {
      playCorrectTone();
      const allRevealed = currentWord.word.split('').every(l => newGuessed.has(l));
      if (allRevealed) {
        endRoundRef.current(true);
      }
    } else {
      playWrongTone();
      const newWrong = wrongAttempts + 1;
      setWrongAttempts(newWrong);
      setShakeBoard(true);
      setTimeout(() => setShakeBoard(false), 400);
      if (newWrong >= MAX_WRONG) {
        endRoundRef.current(false);
      }
    }
  }, [gameStatus, guessedLetters, currentWord.word, wrongAttempts]); // eslint-disable-line react-hooks/exhaustive-deps

  const startNewRound = useCallback((newDifficulty?: 'Easy' | 'Medium' | 'Hard') => {
    const diff = newDifficulty || difficultyRef.current;
    const words = getWordsByDifficulty(diff);
    const newWord = selectRandomWord(words, completedWordsRef.current);
    setCurrentWord(newWord);
    setGuessedLetters(new Set());
    setWrongAttempts(0);
    setGameStatus('playing');
    setHintUsed(false);
    setShowEducational(false);
    resetTimer();
    if (timerEnabledRef.current) {
      setTimeout(() => startTimer(), 100);
    }
  }, [resetTimer, startTimer]);

  const handleDifficultyChange = useCallback((d: 'Easy' | 'Medium' | 'Hard') => {
    setDifficulty(d);
    startNewRound(d);
  }, [startNewRound]);

  const handleEndSession = useCallback(() => {
    pauseTimer();
    if (scoreRef.current > 0 && isTopTen(scoreRef.current)) {
      setShowNamePrompt(true);
    } else {
      onBack();
    }
  }, [pauseTimer, onBack]);

  const handleNameSubmit = useCallback((name: string) => {
    saveScore({
      name,
      score: scoreRef.current,
      streak: streakRef.current,
      wordsCompleted: completedWordsRef.current.size,
    });
    setShowNamePrompt(false);
    onBack();
  }, [onBack]);

  const handleNameSkip = useCallback(() => {
    setShowNamePrompt(false);
    onBack();
  }, [onBack]);

  // Start timer on mount if enabled
  useEffect(() => {
    if (timerEnabled) {
      startTimer();
    }
    return () => {
      pauseTimer();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const progress = calculateProgress(completedWords, totalWords);

  return (
    <div className="min-h-screen flex flex-col" style={{ zIndex: 1 }}>
      {/* Header */}
      <header className="flex items-center justify-between px-3 md:px-6 py-3 border-b border-border/50 gap-2 flex-wrap bg-space-darker/60 backdrop-blur-sm">
        <div className="flex items-center gap-2 md:gap-3">
          <button
            onClick={handleEndSession}
            className="flex items-center gap-1.5 text-muted-foreground hover:text-space-cyan transition-colors font-exo text-sm"
            title="End session"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Menu</span>
          </button>
          <div className="hidden md:block">
            <EarthOrbitalRing />
          </div>
        </div>

        {/* Score display */}
        <ScoreDisplay
          score={score}
          streak={streak}
          progress={progress}
          wordsCompleted={completedWords.size}
          totalWords={totalWords}
        />

        <div className="flex items-center gap-2">
          {timerEnabled && (
            <TimerDisplay timeRemaining={timeRemaining} isRunning={isRunning} />
          )}
          <MuteToggle />
        </div>
      </header>

      {/* Main game area */}
      <main className="flex-1 flex flex-col items-center px-3 md:px-6 py-4 md:py-6 max-w-2xl mx-auto w-full">
        {/* Difficulty + round info */}
        <div className="flex items-center justify-between w-full mb-4 gap-2 flex-wrap">
          <DifficultySelector selected={difficulty} onChange={handleDifficultyChange} />
          <div className="flex items-center gap-2 text-xs text-muted-foreground font-exo">
            <span>Round {roundsPlayed + 1}</span>
            <span>·</span>
            <span
              className={`font-semibold ${
                wrongAttempts >= 5
                  ? 'text-space-red'
                  : wrongAttempts >= 3
                  ? 'text-space-amber'
                  : 'text-space-cyan'
              }`}
            >
              {MAX_WRONG - wrongAttempts} lives left
            </span>
          </div>
        </div>

        {/* Game status banner */}
        {gameStatus !== 'playing' && (
          <div
            className={`
              w-full text-center py-3 px-4 rounded-lg mb-4 font-orbitron font-bold text-base md:text-lg
              animate-slide-down border-2
              ${gameStatus === 'won'
                ? 'bg-space-cyan/10 border-space-cyan text-space-cyan shadow-glow-cyan'
                : 'bg-space-red/10 border-space-red text-space-red shadow-glow-red'
              }
            `}
          >
            {gameStatus === 'won'
              ? '🎉 Excellent! Signal Acquired!'
              : '📡 Signal Lost — Mission Failed'}
          </div>
        )}

        {/* Hangman figure */}
        <div className="w-full flex justify-center mb-2">
          <HangmanFigure wrongAttempts={wrongAttempts} />
        </div>

        {/* Word display */}
        <div className={shakeBoard ? 'animate-shake' : ''}>
          <WordDisplay
            word={currentWord.word}
            guessedLetters={guessedLetters}
            revealed={gameStatus === 'lost'}
          />
        </div>

        {/* Category hint */}
        <p className="text-xs text-muted-foreground font-exo mt-1 mb-4 text-center">
          {currentWord.word.length} letters · {difficulty} · Satellite Communication
        </p>

        {/* Controls row */}
        <div className="flex items-center justify-between w-full mb-4 gap-2 flex-wrap">
          <HintButton
            hint={currentWord.hint}
            hintUsed={hintUsed}
            onHintUsed={() => setHintUsed(true)}
          />

          {gameStatus !== 'playing' && (
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => startNewRound()}
                className="flex items-center gap-2 px-4 py-2 rounded border-2 border-space-cyan text-space-cyan bg-space-cyan/10 hover:bg-space-cyan/20 font-orbitron text-sm font-bold transition-all shadow-glow-cyan"
              >
                <RotateCcw className="w-4 h-4" />
                Play Again
              </button>
              <button
                onClick={handleEndSession}
                className="flex items-center gap-2 px-3 py-2 rounded border border-border text-muted-foreground hover:text-foreground font-exo text-sm transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">End Session</span>
              </button>
            </div>
          )}
        </div>

        {/* Letter board */}
        <LetterBoard
          guessedLetters={guessedLetters}
          correctLetters={correctLetters}
          onLetterClick={handleLetterGuess}
          disabled={gameStatus !== 'playing'}
        />
      </main>

      {/* Educational panel overlay */}
      {showEducational && (
        <EducationalPanel
          wordEntry={currentWord}
          won={gameStatus === 'won'}
          randomFact={randomFact}
          onClose={() => setShowEducational(false)}
        />
      )}

      {/* Name prompt for leaderboard */}
      <NamePrompt
        open={showNamePrompt}
        score={score}
        streak={streak}
        wordsCompleted={completedWords.size}
        onSubmit={handleNameSubmit}
        onSkip={handleNameSkip}
      />
    </div>
  );
};

export default HangmanGame;
