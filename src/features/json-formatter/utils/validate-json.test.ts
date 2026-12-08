import { describe, expect, it } from 'vitest';
import { validateJson } from './validate-json';

describe('validateJson', () => {
  it('returns valid for a correct JSON object', () => {
    expect(validateJson('{"name":"Ahmad"}')).toEqual({
      isValid: true,
      error: null,
    });
  });

  it('returns valid for a JSON array', () => {
    expect(validateJson('[1,2,3]')).toEqual({
      isValid: true,
      error: null,
    });
  });

  it('returns valid for JSON primitive values', () => {
    expect(validateJson('"Hello"')).toEqual({
      isValid: true,
      error: null,
    });
  });

  it('returns invalid for malformed JSON', () => {
    const result = validateJson('{invalid}');

    expect(result.isValid).toBe(false);
    expect(result.error).toBeTruthy();
  });

  it('returns invalid for empty input', () => {
    const result = validateJson('');

    expect(result.isValid).toBe(false);
    expect(result.error).toBeTruthy();
  });

  it('returns invalid for trailing commas', () => {
    const result = validateJson('{"name":"Ahmad",}');

    expect(result.isValid).toBe(false);
    expect(result.error).toBeTruthy();
  });
});
