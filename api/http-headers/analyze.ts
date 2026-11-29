import type { VercelRequest, VercelResponse } from '@vercel/node';
import dns from 'node:dns/promises';
import http from 'node:http';
import https from 'node:https';
import net, { type LookupFunction } from 'node:net';
import ipaddr from 'ipaddr.js';

const REQUEST_TIMEOUT = 10_000;
const DNS_TIMEOUT = 5_000;
const MAX_REDIRECTS = 3;
const MAX_HEADER_SIZE = 64 * 1024;

interface TargetAddress {
  address: string;
  family: number;
}

interface TargetResponse {
  url: string;
  statusCode: number;
  statusText: string;
  headers: { name: string; value: string }[];
  redirect?: string;
}

const isPublicIp = (address: string): boolean => {
  if (!ipaddr.isValid(address)) return false;

  const parsed = ipaddr.parse(address);

  if (parsed.kind() === 'ipv6') {
    const ipv6 = parsed as ipaddr.IPv6;

    if (ipv6.isIPv4MappedAddress()) {
      return isPublicIp(ipv6.toIPv4Address().toString());
    }
  }

  return parsed.range() === 'unicast';
};

const resolvePublicAddress = async (
  hostname: string,
): Promise<TargetAddress> => {
  const normalizedHost = hostname.replace(/^\[|\]$/g, '').toLowerCase();

  if (
    normalizedHost === 'localhost' ||
    normalizedHost.endsWith('.localhost') ||
    normalizedHost.endsWith('.local') ||
    normalizedHost.endsWith('.internal')
  ) {
    throw new Error('Local network addresses are not allowed.');
  }

  if (net.isIP(normalizedHost)) {
    if (!isPublicIp(normalizedHost)) {
      throw new Error('Private or reserved IP addresses are not allowed.');
    }

    return {
      address: normalizedHost,
      family: net.isIP(normalizedHost),
    };
  }

  let addresses: { address: string; family: number }[];

  let timeoutId: ReturnType<typeof setTimeout> | undefined;

  try {
    addresses = await Promise.race([
      dns.lookup(normalizedHost, {
        all: true,
        verbatim: true,
      }),
      new Promise<never>((_, reject) => {
        timeoutId = setTimeout(
          () => reject(new Error('DNS lookup timed out.')),
          DNS_TIMEOUT,
        );
      }),
    ]);
  } catch {
    throw new Error('Unable to resolve the target hostname.');
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
  }

  if (addresses.length === 0) {
    throw new Error('Unable to resolve the target hostname.');
  }

  if (addresses.some(({ address }) => !isPublicIp(address))) {
    throw new Error('Target resolves to a private or reserved IP address.');
  }

  const selected = addresses[0];

  return {
    address: selected.address,
    family: selected.family,
  };
};

const requestTarget = (
  url: URL,
  target: TargetAddress,
): Promise<TargetResponse> =>
  new Promise((resolve, reject) => {
    const hostname = url.hostname.replace(/^\[|\]$/g, '');
    const isHttps = url.protocol === 'https:';

    const pinnedLookup: LookupFunction = (_hostname, options, callback) => {
      if (options && typeof options === 'object' && options.all) {
        callback(null, [
          {
            address: target.address,
            family: target.family,
          },
        ]);
        return;
      }

      callback(null, target.address, target.family);
    };

    const requestOptions = {
      hostname,
      port: url.port || undefined,
      path: `${url.pathname}${url.search}`,
      method: 'GET',
      headers: {
        'User-Agent': 'DevToolKit-HTTP-Headers-Analyzer/1.0',
        Range: 'bytes=0-0',
      },
      lookup: pinnedLookup,
      maxHeaderSize: MAX_HEADER_SIZE,
      ...(isHttps && !net.isIP(hostname) ? { servername: hostname } : {}),
    };

    const client = isHttps ? https : http;

    const request = client.request(requestOptions, (response) => {
      const statusCode = response.statusCode ?? 0;

      const headers = Object.entries(response.headers).flatMap(
        ([name, value]) => {
          if (value === undefined) return [];

          return [
            {
              name,
              value: Array.isArray(value) ? value.join(', ') : value,
            },
          ];
        },
      );

      const location = response.headers.location;

      response.destroy();

      resolve({
        url: url.href,
        statusCode,
        statusText: response.statusMessage ?? '',
        headers,
        redirect: [301, 302, 303, 307, 308].includes(statusCode)
          ? location
          : undefined,
      });
    });

    request.setTimeout(REQUEST_TIMEOUT, () => {
      request.destroy(new Error('Request timed out.'));
    });

    request.on('error', reject);
    request.end();
  });

const fetchTarget = async (inputUrl: string) => {
  let currentUrl = new URL(inputUrl);

  for (let attempt = 0; attempt <= MAX_REDIRECTS; attempt++) {
    if (!['http:', 'https:'].includes(currentUrl.protocol)) {
      throw new Error('Only HTTP and HTTPS URLs are supported.');
    }

    if (currentUrl.username || currentUrl.password) {
      throw new Error('URLs containing credentials are not allowed.');
    }

    const hostname = currentUrl.hostname.replace(/^\[|\]$/g, '');
    const target = await resolvePublicAddress(hostname);
    const result = await requestTarget(currentUrl, target);

    if (!result.redirect) {
      return {
        url: result.url,
        statusCode: result.statusCode,
        statusText: result.statusText,
        headers: result.headers,
      };
    }

    if (attempt === MAX_REDIRECTS) {
      throw new Error('Maximum redirect limit exceeded.');
    }

    currentUrl = new URL(result.redirect, currentUrl);
  }

  throw new Error('Unable to complete the request.');
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');

    return res.status(405).json({
      error: 'Method not allowed.',
    });
  }

  try {
    const { url } = req.body ?? {};

    if (typeof url !== 'string' || !url.trim() || url.length > 2048) {
      return res.status(400).json({
        error: 'A valid URL is required (maximum 2048 characters).',
      });
    }

    let parsedUrl: URL;

    try {
      parsedUrl = new URL(url.trim());
    } catch {
      return res.status(400).json({
        error: 'Please enter a valid URL.',
      });
    }

    const result = await fetchTarget(parsedUrl.href);

    return res.status(200).json(result);
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : 'Failed to analyze HTTP headers.';

    return res.status(400).json({ error: message });
  }
}
