import { expect, test } from 'vitest';
import { canRunScene, type SceneEnv } from '../../src/components/home/hero/eligibility';

const ABLE: SceneEnv = { width: 821, reducedMotion: false, saveData: false, webgl: true };

test('runs on a wide screen with WebGL and no restrictions', () => {
  expect(canRunScene(ABLE)).toBe(true);
});

test.each<[string, Partial<SceneEnv>]>([
  ['at 820px', { width: 820 }],
  ['with reduced motion', { reducedMotion: true }],
  ['with data saver', { saveData: true }],
  ['without WebGL', { webgl: false }],
])('does not run %s', (_, change) => {
  expect(canRunScene({ ...ABLE, ...change })).toBe(false);
});
