import type { HttpAnalysisResult } from '../http-headers.types';

interface ProxyResponse {
  url: string;
  statusCode: number;
  statusText: string;
  headers: { name: string; value: string }[];
  error?: string;
}

const isExtensionEnvironment = (): boolean =>
  typeof chrome !== 'undefined' && Boolean(chrome.runtime?.id);

const validateUrl = (inputUrl: string): URL => {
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

  return parsedUrl;
};

const analyzeWithExtension = async (url: URL): Promise<ProxyResponse> => {
  const response = await fetch(url.href, {
    method: 'GET',
    redirect: 'follow',
  });

  return {
    url: response.url || url.href,
    statusCode: response.status,
    statusText: response.statusText,
    headers: Array.from(response.headers.entries()).map(([name, value]) => ({
      name,
      value,
    })),
  };
};

const analyzeWithProxy = async (url: URL): Promise<ProxyResponse> => {
  const response = await fetch('/api/http-headers/analyze', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ url: url.href }),
  });

  const data = (await response.json()) as ProxyResponse;

  if (!response.ok) {
    throw new Error(data.error || 'Unable to analyze HTTP headers.');
  }

  return data;
};

export const analyzeHttpHeaders = async (
  inputUrl: string,
): Promise<HttpAnalysisResult> => {
  const parsedUrl = validateUrl(inputUrl);

  try {
    const result = isExtensionEnvironment()
      ? await analyzeWithExtension(parsedUrl)
      : await analyzeWithProxy(parsedUrl);

    return {
      url: result.url,
      statusCode: result.statusCode,
      statusText: result.statusText,
      headers: result.headers,
      analysis: [],
      error: null,
    };
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }

    throw new Error('Failed to analyze HTTP headers.', { cause: error });
  }
};
