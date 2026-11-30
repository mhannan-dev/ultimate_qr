import { describe, expect, it } from 'vitest';
import { MIN_QUIET_ZONE_MODULES, clampQuietZone } from './constants.ts';

describe('clampQuietZone', () => {
  it('never returns less than the minimum quiet zone', () => {
    expect(clampQuietZone(1)).toBe(MIN_QUIET_ZONE_MODULES);
    expect(clampQuietZone(-3)).toBe(MIN_QUIET_ZONE_MODULES);
  });

  it('keeps larger whole-module values', () => {
    expect(clampQuietZone(6)).toBe(6);
    expect(clampQuietZone(6.9)).toBe(6);
  });

  it('falls back to the minimum for non-finite input', () => {
    expect(clampQuietZone(Number.NaN)).toBe(MIN_QUIET_ZONE_MODULES);
    expect(clampQuietZone(Number.POSITIVE_INFINITY)).toBe(MIN_QUIET_ZONE_MODULES);
  });
});
