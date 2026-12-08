import { describe, expect, it } from 'vitest';
import { generatePassword } from './password';
import type { PasswordOptions } from './password';

const defaultOptions: PasswordOptions = {
  length: 12,
  includeUppercase: true,
  includeLowercase: true,
  includeNumbers: true,
  includeSymbols: true,
};

describe('generatePassword', () => {
  it('generates a password with the requested length', () => {
    const password = generatePassword(defaultOptions);

    expect(password).toHaveLength(12);
  });

  it('includes uppercase characters when enabled', () => {
    const password = generatePassword({
      ...defaultOptions,
      includeLowercase: false,
      includeNumbers: false,
      includeSymbols: false,
    });

    expect(password).toMatch(/[A-Z]/);
  });

  it('includes lowercase characters when enabled', () => {
    const password = generatePassword({
      ...defaultOptions,
      includeUppercase: false,
      includeNumbers: false,
      includeSymbols: false,
    });

    expect(password).toMatch(/[a-z]/);
  });

  it('includes numbers when enabled', () => {
    const password = generatePassword({
      ...defaultOptions,
      includeUppercase: false,
      includeLowercase: false,
      includeSymbols: false,
    });

    expect(password).toMatch(/[0-9]/);
  });

  it('includes symbols when enabled', () => {
    const password = generatePassword({
      ...defaultOptions,
      includeUppercase: false,
      includeLowercase: false,
      includeNumbers: false,
    });

    expect(password).toMatch(/[!@#$%^&*()_+\-=[\]{}|;:,.<>?]/);
  });

  it('includes every selected character type', () => {
    const password = generatePassword(defaultOptions);

    expect(password).toMatch(/[A-Z]/);
    expect(password).toMatch(/[a-z]/);
    expect(password).toMatch(/[0-9]/);
    expect(password).toMatch(/[!@#$%^&*()_+\-=[\]{}|;:,.<>?]/);
  });

  it('generates a password with minimum valid length', () => {
    const password = generatePassword({
      ...defaultOptions,
      length: 1,
      includeLowercase: false,
      includeNumbers: false,
      includeSymbols: false,
    });

    expect(password).toHaveLength(1);
    expect(password).toMatch(/[A-Z]/);
  });

  it('generates a password with maximum valid length', () => {
    const password = generatePassword({
      ...defaultOptions,
      length: 128,
    });

    expect(password).toHaveLength(128);
  });

  it('throws an error for zero length', () => {
    expect(() => generatePassword({ ...defaultOptions, length: 0 })).toThrow(
      'Password length must be between 1 and 128.',
    );
  });

  it('throws an error for length greater than 128', () => {
    expect(() => generatePassword({ ...defaultOptions, length: 129 })).toThrow(
      'Password length must be between 1 and 128.',
    );
  });

  it('throws an error for decimal length', () => {
    expect(() => generatePassword({ ...defaultOptions, length: 5.5 })).toThrow(
      'Password length must be between 1 and 128.',
    );
  });

  it('throws an error when no character type is selected', () => {
    expect(() =>
      generatePassword({
        ...defaultOptions,
        includeUppercase: false,
        includeLowercase: false,
        includeNumbers: false,
        includeSymbols: false,
      }),
    ).toThrow('Select at least one character type.');
  });

  it('throws an error when length is smaller than selected groups', () => {
    expect(() =>
      generatePassword({
        ...defaultOptions,
        length: 2,
      }),
    ).toThrow(
      'Password length must be at least the number of selected character types.',
    );
  });
});
