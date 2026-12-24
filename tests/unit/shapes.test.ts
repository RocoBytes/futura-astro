import { describe, expect, test } from 'vitest';
import { SERVICES } from '../../src/data/services';
import { buildClouds, createRandom } from '../../src/components/home/hero/shapes';

const COUNT = 2000;

describe('buildClouds', () => {
  const clouds = buildClouds(COUNT, createRandom());

  test('returns one cloud per service with the requested points', () => {
    expect(clouds).toHaveLength(SERVICES.length);
    for (const { positions, accents } of clouds) {
      expect(positions).toHaveLength(COUNT * 3);
      expect(accents).toHaveLength(COUNT);
    }
  });

  test('contains only finite positions', () => {
    for (const { positions } of clouds) expect(positions.every(Number.isFinite)).toBe(true);
  });

  test('marks some points of each cloud as accent, and not all', () => {
    for (const { accents } of clouds) expect(new Set(accents)).toEqual(new Set([0, 1]));
  });

  test('is repeatable for the same seed', () => {
    expect(buildClouds(COUNT, createRandom())).toEqual(clouds);
  });
});
