import type { HeaderAnalysis, HttpHeader } from '../http-headers.types';

const SECURITY_HEADERS = [
  {
    name: 'content-security-policy',
    description: 'Controls which resources the browser can load.',
    recommendation:
      'Configure a Content-Security-Policy appropriate for your application.',
  },
  {
    name: 'strict-transport-security',
    description: 'Enforces HTTPS connections.',
    recommendation:
      'Configure Strict-Transport-Security with an appropriate max-age.',
  },
  {
    name: 'x-content-type-options',
    description: 'Prevents MIME type sniffing.',
    recommendation: 'Set X-Content-Type-Options to nosniff.',
  },
  {
    name: 'x-frame-options',
    description: 'Controls whether the page can be embedded in frames.',
    recommendation: 'Configure X-Frame-Options or use frame-ancestors in CSP.',
  },
  {
    name: 'referrer-policy',
    description: 'Controls how much referrer information is shared.',
    recommendation: 'Set a Referrer-Policy appropriate for your application.',
  },
  {
    name: 'permissions-policy',
    description: 'Controls access to browser features and APIs.',
    recommendation:
      'Configure Permissions-Policy for required browser features.',
  },
] as const;

export const analyzeSecurityHeaders = (
  headers: HttpHeader[],
): HeaderAnalysis[] => {
  const headerMap = new Map(
    headers.map((header) => [header.name.toLowerCase(), header.value]),
  );

  return SECURITY_HEADERS.map((header) => {
    const value = headerMap.get(header.name);

    return {
      name: header.name,
      description: header.description,
      category: 'security',
      status: value ? 'present' : 'missing',
      value,
      recommendation: value ? undefined : header.recommendation,
    };
  });
};
