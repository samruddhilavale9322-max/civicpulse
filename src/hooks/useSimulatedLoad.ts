import { useCallback, useEffect, useRef, useState } from 'react';

interface UseSimulatedLoadOptions {
  initialDelayMs?: number;
}

/**
 * Provides clean loading and retryable error state helpers for Phase 2 UI views.
 */
export function useSimulatedLoad({
  initialDelayMs = 240,
}: UseSimulatedLoadOptions = {}) {
  const [isLoading, setIsLoading] = useState(initialDelayMs > 0);
  const [error, setError] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const runRefresh = useCallback((shouldFail = false) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setIsLoading(true);
    setError(null);
    timerRef.current = window.setTimeout(() => {
      setIsLoading(false);
      if (shouldFail) {
        setError('Unable to reach municipal dispatch service. Please retry.');
      }
    }, 320);
  }, []);

  useEffect(() => {
    if (initialDelayMs <= 0) return;
    timerRef.current = window.setTimeout(() => {
      setIsLoading(false);
    }, initialDelayMs);

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, [initialDelayMs]);

  return {
    isLoading,
    error,
    refresh: () => runRefresh(false),
    simulateError: () => runRefresh(true),
    clearError: () => setError(null),
  };
}
