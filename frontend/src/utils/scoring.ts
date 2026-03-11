export function calculateScore(params: {
  correctGuesses: number;
  wrongGuesses: number;
  hintUsed: boolean;
  won: boolean;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  timeBonus?: number;
}): number {
  const { correctGuesses, wrongGuesses, hintUsed, won, difficulty, timeBonus = 0 } = params;

  const difficultyMultiplier = { Easy: 1, Medium: 1.5, Hard: 2 };
  const mult = difficultyMultiplier[difficulty];

  let score = 0;
  if (won) {
    score += 100 * mult;
    score += correctGuesses * 5 * mult;
    score -= wrongGuesses * 10;
    if (!hintUsed) score += 50 * mult;
    score += timeBonus;
  } else {
    score += correctGuesses * 2;
    score -= wrongGuesses * 5;
  }

  return Math.max(0, Math.round(score));
}

export function updateStreak(won: boolean, currentStreak: number): number {
  return won ? currentStreak + 1 : 0;
}

export function calculateProgress(completedWords: Set<string>, totalWords: number): number {
  if (totalWords === 0) return 0;
  return Math.round((completedWords.size / totalWords) * 100);
}
