import { describe, expect, it } from 'vitest';
import { formatDate } from './formatDate';

describe('formatDate', () => {
  it('formats a date correctly', () => {
    const date = new Date(2026, 0, 15);

    expect(formatDate(date)).toBe('Jan 15, 2026');
  });

  it('returns a string', () => {
    const date = new Date(2026, 0, 15);

    expect(typeof formatDate(date)).toBe('string');
  });
});
