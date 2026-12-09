"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function useCountdown(initialSeconds: number, onExpire?: () => void) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [runId, setRunId] = useState(0);
  const onExpireRef = useRef(onExpire);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSeconds((current) => {
        if (current <= 1) {
          window.clearInterval(interval);
          return 0;
        }
        return current - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [runId]);

  useEffect(() => {
    if (seconds === 0) onExpireRef.current?.();
  }, [seconds]);

  const reset = useCallback(() => {
    setSeconds(initialSeconds);
    setRunId((value) => value + 1);
  }, [initialSeconds]);

  return { seconds, reset };
}
