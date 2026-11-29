import type { HttpAnalysisResult } from '../http-headers.types';

export const analyzeHttpHeaders = async (
  inputUrl: string,
): Promise<HttpAnalysisResult> => {
  const url = inputUrl.trim();

  if (!url) {
    throw new Error('Please enter a URL.');
  }

  let parsedUrl: URL;

  try {
    parsedUrl = new URL(url);
  } catch {
    throw new Error('Please enter a valid URL.');
  }

  if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
    throw new Error('Only HTTP and HTTPS URLs are supported.');
  }

  try {
    const response = await fetch(parsedUrl.href, {
      method: 'GET',
      redirect: 'follow',
    });

    const headers = Array.from(response.headers.entries()).map(
      ([name, value]) => ({
        name,
        value,
      }),
    );

    return {
      url: response.url || parsedUrl.href,
      statusCode: response.status,
      statusText: response.statusText,
      headers,
      analysis: [],
      error: null,
    };
  } catch {
    throw new Error(
      'Unable to access response headers. The server may block cross-origin requests through CORS.',
    );
  }
};
