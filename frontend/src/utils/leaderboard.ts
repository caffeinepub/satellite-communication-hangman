export interface LeaderboardEntry {
  name: string;
  score: number;
  streak: number;
  wordsCompleted: number;
  timestamp: number;
}

const STORAGE_KEY = 'satcomm_hangman_leaderboard';

export function loadLeaderboard(): LeaderboardEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as LeaderboardEntry[];
  } catch {
    return [];
  }
}

export function saveScore(entry: Omit<LeaderboardEntry, 'timestamp'>): LeaderboardEntry[] {
  const board = loadLeaderboard();
  const newEntry: LeaderboardEntry = { ...entry, timestamp: Date.now() };
  board.push(newEntry);
  board.sort((a, b) => b.score - a.score);
  const top10 = board.slice(0, 10);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(top10));
  } catch {
    // ignore storage errors
  }
  return top10;
}

export function isTopTen(score: number): boolean {
  const board = loadLeaderboard();
  if (board.length < 10) return true;
  return score > board[board.length - 1].score;
}
