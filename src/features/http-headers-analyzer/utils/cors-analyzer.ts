import type { HeaderAnalysis, HttpHeader } from '../http-headers.types';

const CORS_HEADERS = [
  {
    name: 'access-control-allow-origin',
    description: 'Specifies which origins can access the resource.',
  },
  {
    name: 'access-control-allow-methods',
    description: 'Lists the HTTP methods allowed for cross-origin requests.',
  },
  {
    name: 'access-control-allow-headers',
    description: 'Lists request headers allowed in cross-origin requests.',
  },
  {
    name: 'access-control-allow-credentials',
    description:
      'Indicates whether credentials can be included in cross-origin requests.',
  },
  {
    name: 'access-control-expose-headers',
    description: 'Lists response headers exposed to browser JavaScript.',
  },
] as const;

export const analyzeCorsHeaders = (headers: HttpHeader[]): HeaderAnalysis[] => {
  const headerMap = new Map(
    headers.map((header) => [header.name.toLowerCase(), header.value]),
  );

  return CORS_HEADERS.map((header) => {
    const value = headerMap.get(header.name);

    return {
      name: header.name,
      description: header.description,
      category: 'cors',
      status: value ? 'present' : 'missing',
      value,
    };
  });
};
