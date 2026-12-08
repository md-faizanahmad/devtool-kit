import { describe, expect, it } from 'vitest';
import { decodeUrl, encodeUrl } from './url-encoder';

describe('encodeUrl', () => {
  it('encodes special characters', () => {
    expect(encodeUrl('hello world')).toBe('hello%20world');
  });

  it('encodes URL reserved characters', () => {
    expect(encodeUrl('hello&name=Ahmad')).toBe('hello%26name%3DAhmad');
  });

  it('encodes Unicode characters', () => {
    expect(encodeUrl('Hello 🌍')).toBe('Hello%20%F0%9F%8C%8D');
  });

  it('returns an empty string for empty input', () => {
    expect(encodeUrl('')).toBe('');
  });

  it('preserves unreserved characters', () => {
    expect(encodeUrl('hello-world_123')).toBe('hello-world_123');
  });
});

describe('decodeUrl', () => {
  it('decodes URL-encoded text', () => {
    expect(decodeUrl('hello%20world')).toBe('hello world');
  });

  it('decodes reserved characters', () => {
    expect(decodeUrl('hello%26name%3DAhmad')).toBe('hello&name=Ahmad');
  });

  it('decodes Unicode characters', () => {
    expect(decodeUrl('Hello%20%F0%9F%8C%8D')).toBe('Hello 🌍');
  });

  it('returns an empty string for empty input', () => {
    expect(decodeUrl('')).toBe('');
  });

  it('throws an error for malformed percent encoding', () => {
    expect(() => decodeUrl('%ZZ')).toThrow(URIError);
  });

  it('throws an error for incomplete percent encoding', () => {
    expect(() => decodeUrl('%')).toThrow(URIError);
  });
});
