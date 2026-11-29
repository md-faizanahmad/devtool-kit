import type { HeaderAnalysis, HttpHeader } from '../http-headers.types';

const CACHE_HEADERS = [
  {
    name: 'cache-control',
    description: 'Defines caching rules and cache lifetime.',
  },
  {
    name: 'expires',
    description: 'Specifies when a cached response expires.',
  },
  {
    name: 'etag',
    description: 'Provides a validator for cached resource versions.',
  },
  {
    name: 'last-modified',
    description: 'Indicates when the resource was last modified.',
  },
  {
    name: 'age',
    description: 'Indicates how long the response has been in a shared cache.',
  },
  {
    name: 'vary',
    description: 'Specifies which request headers affect the response.',
  },
] as const;

export const analyzeCacheHeaders = (
  headers: HttpHeader[],
): HeaderAnalysis[] => {
  const headerMap = new Map(
    headers.map((header) => [header.name.toLowerCase(), header.value]),
  );

  return CACHE_HEADERS.map((header) => {
    const value = headerMap.get(header.name);

    return {
      name: header.name,
      description: header.description,
      category: 'cache',
      status: value ? 'present' : 'missing',
      value,
      recommendation: undefined,
    };
  });
};
