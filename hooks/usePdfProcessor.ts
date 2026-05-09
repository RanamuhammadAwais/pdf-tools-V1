'use client';
import { useState, useCallback } from 'react';

export function usePdfProcessor() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const processAsync = useCallback(async (fn: () => Promise<void>) => {
    setIsLoading(true);
    setError(null);
    setProgress(0);
    try {
      await fn();
      setProgress(100);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message.includes('Invalid PDF')
            ? "This file doesn't look like a valid PDF."
            : err.message.includes('corrupt') || err.message.includes('Failed to fetch')
            ? 'Unable to read this PDF. Try re-exporting from your original source.'
            : `Processing failed: ${err.message}`
          : 'An unexpected error occurred. Please try again.';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setIsLoading(false);
    setError(null);
    setProgress(0);
  }, []);

  return { isLoading, error, progress, processAsync, reset, setProgress };
}
