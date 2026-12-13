import { useState, useEffect } from 'react';

/**
 * Countdown timer that decrements every second while `running` is true.
 * Stops automatically at 0. Returns current seconds remaining.
 * A new `resetKey` starts the clock again from `seconds` (a new round on the same screen).
 */
export function useCountdown(seconds: number, running: boolean, resetKey: number = 0): number {
  const [timeLeft, setTimeLeft] = useState(seconds);
  const [startedFor, setStartedFor] = useState(resetKey);
  if (startedFor !== resetKey) {
    setStartedFor(resetKey);
    setTimeLeft(seconds);
  }

  useEffect(() => {
    if (!running || timeLeft <= 0) return;

    const id = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(id);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(id);
  }, [running, resetKey]);

  return timeLeft;
}
