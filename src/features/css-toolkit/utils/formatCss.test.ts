import { describe, expect, it } from 'vitest';
import { formatCss } from './formatCss';

describe('formatCss', () => {
  it('formats CSS with proper indentation', async () => {
    const input = 'body{color:red;background:white}';

    const result = await formatCss(input);

    expect(result).toBe('body {\n  color: red;\n  background: white;\n}\n');
  });

  it('adds semicolons to CSS declarations', async () => {
    const result = await formatCss('h1{color:blue}');

    expect(result).toContain('color: blue;');
  });

  it('formats nested media queries', async () => {
    const input = '@media(max-width:768px){body{display:none}}';

    const result = await formatCss(input);

    expect(result).toContain('@media (max-width: 768px)');
    expect(result).toContain('display: none;');
  });

  it('formats multiple CSS rules', async () => {
    const input = 'h1{color:red}p{font-size:16px}';

    const result = await formatCss(input);

    expect(result).toContain('h1 {');
    expect(result).toContain('p {');
  });

  it('handles empty CSS input', async () => {
    expect(await formatCss('')).toBe('');
  });

  it('rejects invalid CSS syntax', async () => {
    await expect(formatCss('a{color:red')).rejects.toThrow();
  });
});
