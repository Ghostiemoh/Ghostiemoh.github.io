import { describe, it, expect } from 'vitest';
import { timing, revealClass, prefersReducedMotion } from './motion';

describe('motion timing tokens', () => {
  it('keeps the reveal under a second and non-looping', () => {
    expect(timing.revealMs).toBeLessThanOrEqual(700);
    expect(timing.staggerMs).toBeLessThanOrEqual(100);
    expect(timing.ease).toMatch(/cubic-bezier/);
  });
});

describe('revealClass', () => {
  it('always carries the base reveal class', () => {
    expect(revealClass(false)).toBe('reveal');
    expect(revealClass(true)).toContain('reveal');
  });

  it('adds is-visible only once visible', () => {
    expect(revealClass(false)).not.toContain('is-visible');
    expect(revealClass(true)).toContain('is-visible');
  });
});

describe('prefersReducedMotion', () => {
  it('is false when window is undefined (server render)', () => {
    expect(prefersReducedMotion()).toBe(false);
  });
});

import { parseFigure, formatFigure } from './motion';

describe('count-up figures', () => {
  it('ends on exactly the original text', () => {
    for (const text of ['14.63%', '₦119.29 trillion', '327.5 million', '1,251', '4.14 points', '52.1%']) {
      const parts = parseFigure(text);
      expect(formatFigure(parts, parts.value)).toBe(text);
    }
  });

  it('starts from zero with the same shape', () => {
    expect(formatFigure(parseFigure('₦119.29 trillion'), 0)).toBe('₦0.00 trillion');
    expect(formatFigure(parseFigure('12,345'), 1234)).toBe('1,234');
  });

  it('leaves text without a number alone', () => {
    expect(parseFigure('B.Sc')).toBeNull();
  });
});
