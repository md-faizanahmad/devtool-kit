import { describe, expect, it } from 'vitest';
import { validateCss } from './validateCss';

describe('validateCss', () => {
  it('returns valid for correct CSS', async () => {
    const result = await validateCss('body { color: red; }');

    expect(result).toEqual({
      isValid: true,
      errors: [],
    });
  });

  it('returns valid for multiple CSS rules', async () => {
    const css = 'h1 { color: red; } p { margin: 0; }';

    const result = await validateCss(css);

    expect(result.isValid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it('returns valid for nested media queries', async () => {
    const css = '@media (max-width: 768px) { body { display: none; } }';

    const result = await validateCss(css);

    expect(result.isValid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it('returns valid for empty CSS input', async () => {
    const result = await validateCss('');

    expect(result).toEqual({
      isValid: true,
      errors: [],
    });
  });

  it('returns invalid for unclosed CSS blocks', async () => {
    const result = await validateCss('body { color: red;');

    expect(result.isValid).toBe(false);
    expect(result.errors).toHaveLength(1);
    expect(result.errors[0]).toBeTruthy();
  });

  it('accepts syntactically parseable CSS with an empty declaration value', async () => {
    const result = await validateCss('body { color: ; }');

    expect(result).toEqual({
      isValid: true,
      errors: [],
    });
  });
});
