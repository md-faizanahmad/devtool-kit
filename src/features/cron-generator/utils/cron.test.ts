import { describe, expect, it } from 'vitest';
import { generateCronExpression, describeCronExpression } from './cron';
import type { CronGeneratorConfig } from '../types/cron-generator.types';

const defaultConfig: CronGeneratorConfig = {
  scheduleType: 'daily',
  minute: 30,
  hour: 9,
  dayOfMonth: 15,
  month: 6,
  dayOfWeek: 1,
};

describe('generateCronExpression', () => {
  it('generates a minute schedule', () => {
    expect(
      generateCronExpression({ ...defaultConfig, scheduleType: 'minute' }),
    ).toBe('* * * * *');
  });

  it('generates an hourly schedule', () => {
    expect(
      generateCronExpression({ ...defaultConfig, scheduleType: 'hourly' }),
    ).toBe('30 * * * *');
  });

  it('generates a daily schedule', () => {
    expect(generateCronExpression(defaultConfig)).toBe('30 9 * * *');
  });

  it('generates a weekly schedule', () => {
    expect(
      generateCronExpression({ ...defaultConfig, scheduleType: 'weekly' }),
    ).toBe('30 9 * * 1');
  });

  it('generates a monthly schedule', () => {
    expect(
      generateCronExpression({ ...defaultConfig, scheduleType: 'monthly' }),
    ).toBe('30 9 15 * *');
  });

  it('generates a yearly schedule', () => {
    expect(
      generateCronExpression({ ...defaultConfig, scheduleType: 'yearly' }),
    ).toBe('30 9 15 6 *');
  });

  it('generates a custom schedule', () => {
    expect(
      generateCronExpression({ ...defaultConfig, scheduleType: 'custom' }),
    ).toBe('30 9 15 6 1');
  });

  it('throws an error for invalid minute', () => {
    expect(() =>
      generateCronExpression({ ...defaultConfig, minute: 60 }),
    ).toThrow('Minute must be between 0 and 59.');
  });

  it('throws an error for invalid hour', () => {
    expect(() =>
      generateCronExpression({ ...defaultConfig, hour: 24 }),
    ).toThrow('Hour must be between 0 and 23.');
  });

  it('throws an error for invalid day of month', () => {
    expect(() =>
      generateCronExpression({ ...defaultConfig, dayOfMonth: 32 }),
    ).toThrow('Day of month must be between 1 and 31.');
  });

  it('throws an error for invalid month', () => {
    expect(() =>
      generateCronExpression({ ...defaultConfig, month: 13 }),
    ).toThrow('Month must be between 1 and 12.');
  });

  it('throws an error for invalid day of week', () => {
    expect(() =>
      generateCronExpression({ ...defaultConfig, dayOfWeek: 7 }),
    ).toThrow('Day of week must be between 0 and 6.');
  });

  it('throws an error for decimal minute values', () => {
    expect(() =>
      generateCronExpression({ ...defaultConfig, minute: 2.5 }),
    ).toThrow('Minute must be between 0 and 59.');
  });
});

describe('describeCronExpression', () => {
  it('describes a minute schedule', () => {
    expect(
      describeCronExpression({ ...defaultConfig, scheduleType: 'minute' }),
    ).toBe('Every minute');
  });

  it('describes an hourly schedule', () => {
    expect(
      describeCronExpression({ ...defaultConfig, scheduleType: 'hourly' }),
    ).toBe('Every hour at minute 30');
  });

  it('describes a daily schedule', () => {
    expect(describeCronExpression(defaultConfig)).toBe('Every day at 09:30');
  });

  it('describes a weekly schedule', () => {
    expect(
      describeCronExpression({ ...defaultConfig, scheduleType: 'weekly' }),
    ).toBe('Every Monday at 09:30');
  });

  it('describes a monthly schedule', () => {
    expect(
      describeCronExpression({ ...defaultConfig, scheduleType: 'monthly' }),
    ).toBe('On day 15 of every month at 09:30');
  });

  it('describes a yearly schedule', () => {
    expect(
      describeCronExpression({ ...defaultConfig, scheduleType: 'yearly' }),
    ).toBe('Every June 15 at 09:30');
  });

  it('describes a custom schedule', () => {
    expect(
      describeCronExpression({ ...defaultConfig, scheduleType: 'custom' }),
    ).toBe('At 09:30, on day 15 of every month, in June, and on Monday');
  });

  it('throws an error for invalid configuration', () => {
    expect(() =>
      describeCronExpression({ ...defaultConfig, hour: 24 }),
    ).toThrow('Hour must be between 0 and 23.');
  });

  it('formats single-digit hours and minutes with leading zeros', () => {
    expect(
      describeCronExpression({
        ...defaultConfig,
        hour: 5,
        minute: 7,
      }),
    ).toBe('Every day at 05:07');
  });
});
