import { describe, expect, it } from 'vitest';
import { decodeBase64, encodeBase64 } from './base64';

describe('encodeBase64', () => {
  it('encodes a plain text string', () => {
    expect(encodeBase64('Hello World')).toBe('SGVsbG8gV29ybGQ=');
  });

  it('encodes an empty string', () => {
    expect(encodeBase64('')).toBe('');
  });

  it('encodes Unicode characters correctly', () => {
    expect(encodeBase64('Hello 🌍')).toBe('SGVsbG8g8J+MjQ==');
  });
});

describe('decodeBase64', () => {
  it('decodes a Base64 string', () => {
    expect(decodeBase64('SGVsbG8gV29ybGQ=')).toBe('Hello World');
  });

  it('decodes an empty string', () => {
    expect(decodeBase64('')).toBe('');
  });

  it('decodes Unicode characters correctly', () => {
    expect(decodeBase64('SGVsbG8g8J+MjQ==')).toBe('Hello 🌍');
  });

  it('trims surrounding whitespace', () => {
    expect(decodeBase64(' SGVsbG8= ')).toBe('Hello');
  });

  it('throws an error for invalid Base64 format', () => {
    expect(() => decodeBase64('Invalid@@')).toThrow('Invalid Base64 format.');
  });

  it('throws an error for invalid UTF-8 data', () => {
    expect(() => decodeBase64('/w==')).toThrow();
  });
});
