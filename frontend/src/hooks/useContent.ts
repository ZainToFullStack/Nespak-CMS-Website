import { useEffect, useState } from 'react';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

export function useContent<T extends Record<string, any>>(key: string, fallback: T) {
  const [data, setData] = useState<T>(fallback);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;
    let requestController: AbortController | null = null;
    setLoading(true);
    setError(null);

    const loadContent = async (isInitialLoad: boolean) => {
      requestController?.abort();
      const controller = new AbortController();
      requestController = controller;

      try {
        const response = await fetch(`${API_BASE_URL}/content/${encodeURIComponent(key)}`, { signal: controller.signal });
        if (!response.ok) throw new Error(`Content request failed (${response.status})`);
        const result = await response.json();

        if (!isActive || controller.signal.aborted) return;
        if (result?.data && typeof result.data === 'object' && !Array.isArray(result.data)) {
          setData(result.data as T);
        } else {
          setData(fallback);
        }
        setError(null);
      } catch (fetchError: unknown) {
        if (!isActive || controller.signal.aborted) return;
        if (fetchError instanceof Error) setError(fetchError.message);
        // Keep the last successful value during polling failures; use fallback on the first failure.
        if (isInitialLoad) setData(fallback);
      } finally {
        if (isActive && isInitialLoad) setLoading(false);
      }
    };

    void loadContent(true);
    const pollInterval = window.setInterval(() => { void loadContent(false); }, 30_000);

    return () => {
      isActive = false;
      window.clearInterval(pollInterval);
      requestController?.abort();
    };
  }, [key]);

  return { data, loading, error };
}
