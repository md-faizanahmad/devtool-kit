import type { HeaderAnalysis, HttpHeader } from '../http-headers.types';
import { analyzeSecurityHeaders } from './security-analyzer';
import { analyzeCacheHeaders } from './cache-analyzer';
import { analyzeCorsHeaders } from './cors-analyzer';

export const analyzeHeaders = (headers: HttpHeader[]): HeaderAnalysis[] => {
  const generalAnalysis: HeaderAnalysis[] = headers.map((header) => ({
    name: header.name,
    description: 'HTTP response header.',
    category: 'general',
    status: 'present',
    value: header.value,
  }));

  return [
    ...analyzeSecurityHeaders(headers),
    ...analyzeCacheHeaders(headers),
    ...analyzeCorsHeaders(headers),
    ...generalAnalysis,
  ];
};
