import { describe, expect, it } from 'vitest';
import { generateUuid, generateUuids } from './uuid';

describe('generateUuid', () => {
  it('generates a valid UUID', () => {
    const uuid = generateUuid();

    expect(uuid).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
    );
  });

  it('generates unique UUIDs', () => {
    const firstUuid = generateUuid();
    const secondUuid = generateUuid();

    expect(firstUuid).not.toBe(secondUuid);
  });
});

describe('generateUuids', () => {
  it('generates the requested number of UUIDs', () => {
    const uuids = generateUuids(5);

    expect(uuids).toHaveLength(5);
  });

  it('generates unique UUIDs in an array', () => {
    const uuids = generateUuids(10);

    expect(new Set(uuids).size).toBe(10);
  });

  it('returns one UUID when count is 1', () => {
    expect(generateUuids(1)).toHaveLength(1);
  });

  it('throws an error when count is zero', () => {
    expect(() => generateUuids(0)).toThrow('Count must be a positive integer.');
  });

  it('throws an error when count is negative', () => {
    expect(() => generateUuids(-1)).toThrow(
      'Count must be a positive integer.',
    );
  });

  it('throws an error when count is not an integer', () => {
    expect(() => generateUuids(2.5)).toThrow(
      'Count must be a positive integer.',
    );
  });
});
