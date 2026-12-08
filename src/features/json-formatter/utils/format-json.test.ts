import { describe, expect, it } from 'vitest';
import { formatJson } from './format-json';

describe('formatJson', () => {
  it('formats JSON with pretty mode by default', () => {
    const input = '{"name":"Ahmad","age":25}';

    expect(formatJson(input)).toBe('{\n  "name": "Ahmad",\n  "age": 25\n}');
  });

  it('formats JSON with pretty mode explicitly', () => {
    const input = '{"name":"Ahmad"}';

    expect(formatJson(input, 'pretty')).toBe('{\n  "name": "Ahmad"\n}');
  });

  it('minifies JSON correctly', () => {
    const input = '{ "name": "Ahmad", "age": 25 }';

    expect(formatJson(input, 'minify')).toBe('{"name":"Ahmad","age":25}');
  });

  it('formats nested objects and arrays', () => {
    const input = '{"user":{"skills":["React","TypeScript"]}}';

    const result = formatJson(input);

    expect(JSON.parse(result)).toEqual({
      user: {
        skills: ['React', 'TypeScript'],
      },
    });
  });

  it('formats an empty object', () => {
    expect(formatJson('{}')).toBe('{}');
  });

  it('throws an error for invalid JSON', () => {
    expect(() => formatJson('{invalid}')).toThrow();
  });

  it('throws an error for empty input', () => {
    expect(() => formatJson('')).toThrow();
  });
});
