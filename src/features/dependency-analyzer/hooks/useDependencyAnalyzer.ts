import { useState } from 'react';
import type { DependencyAnalysis } from '../dependency.types';
import { parsePackageJson } from '../utils/parse-package-json';

export function useDependencyAnalyzer() {
  const [analysis, setAnalysis] = useState<DependencyAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState('');

  const analyzePackage = (content: string, name: string) => {
    setError(null);

    try {
      const result = parsePackageJson(content);

      setAnalysis(result);
      setFileName(name);
    } catch (err) {
      setAnalysis(null);
      setFileName('');

      setError(
        err instanceof Error ? err.message : 'Unable to analyze package.json.',
      );
    }
  };

  const resetAnalysis = () => {
    setAnalysis(null);
    setError(null);
    setFileName('');
  };

  return {
    analysis,
    error,
    fileName,
    analyzePackage,
    resetAnalysis,
  };
}
