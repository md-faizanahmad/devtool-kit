import { describe, expect, it } from 'vitest';
import { minifyCss } from './minifyCss';

describe('minifyCss', () => {
  it('removes unnecessary whitespace', () => {
    const input = 'h1 { color: red; }';

    expect(minifyCss(input)).toBe('h1{color:red}');
  });

  it('removes unnecessary semicolons', () => {
    expect(minifyCss('h1{color:red;}')).toBe('h1{color:red}');
  });

  it('minifies multiple CSS rules', () => {
    const input = 'h1 { color: red; } p { margin: 0; }';

    expect(minifyCss(input)).toBe('h1{color:red}p{margin:0}');
  });

  it('minifies CSS with media queries', () => {
    const input = '@media (max-width: 768px) { body { display: none; } }';

    expect(minifyCss(input)).toBe(
      '@media (max-width:768px){body{display:none}}',
    );
  });

  it('handles empty CSS input', () => {
    expect(minifyCss('')).toBe('');
  });
});
