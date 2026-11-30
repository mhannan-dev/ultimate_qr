import { expectTypeOf, test } from 'vitest';
import type { ErrorCorrectionLevel } from './index.ts';

test('ErrorCorrectionLevel is the four QR levels', () => {
  expectTypeOf<ErrorCorrectionLevel>().toEqualTypeOf<'L' | 'M' | 'Q' | 'H'>();
});
