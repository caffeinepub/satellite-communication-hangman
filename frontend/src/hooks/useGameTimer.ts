import { useState, useEffect, useRef, useCallback } from 'react';

const TIMER_DURATION = 30;

interface UseGameTimerOptions {
  onExpire: () => void;
  enabled: boolean;
}

export function useGameTimer({ onExpire, enabled }: UseGameTimerOptions) {
  const [timeRemaining, setTimeRemaining] = useState(TIMER_DURATION);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const onExpireRef = useRef(onExpire);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    if (!enabled) return;
    clearTimer();
    setTimeRemaining(TIMER_DURATION);
    setIsRunning(true);
    intervalRef.current = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          clearTimer();
          setIsRunning(false);
          onExpireRef.current();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [enabled, clearTimer]);

  const pauseTimer = useCallback(() => {
    clearTimer();
    setIsRunning(false);
  }, [clearTimer]);

  const resetTimer = useCallback(() => {
    clearTimer();
    setTimeRemaining(TIMER_DURATION);
    setIsRunning(false);
  }, [clearTimer]);

  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  return { timeRemaining, isRunning, startTimer, pauseTimer, resetTimer };
}
