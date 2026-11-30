import type { ErrorCorrectionLevel } from '@freelyqr/types';

/** Minimum quiet zone (in modules) required around every QR code. */
export const MIN_QUIET_ZONE_MODULES = 4;

/** Error-correction level used when the user has not chosen one. */
export const DEFAULT_ERROR_CORRECTION: ErrorCorrectionLevel = 'M';

/** Returns a quiet-zone size in whole modules that is never below the minimum. */
export function clampQuietZone(modules: number): number {
  if (!Number.isFinite(modules)) return MIN_QUIET_ZONE_MODULES;
  return Math.max(MIN_QUIET_ZONE_MODULES, Math.floor(modules));
}
