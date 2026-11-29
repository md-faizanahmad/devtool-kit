import { useState } from 'react';
import type { HttpAnalysisResult } from '../http-headers.types';
import { analyzeHttpHeaders } from '../utils/http-client';
import { analyzeHeaders } from '../utils/analyze-headers';

export const useHttpHeaders = () => {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState<HttpAnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const analyze = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await analyzeHttpHeaders(url);

      setResult({
        ...response,
        analysis: analyzeHeaders(response.headers),
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to analyze HTTP headers.',
      );
    } finally {
      setLoading(false);
    }
  };

  const clear = () => {
    setUrl('');
    setResult(null);
    setError(null);
  };

  return {
    url,
    setUrl,
    result,
    loading,
    error,
    analyze,
    clear,
  };
};
