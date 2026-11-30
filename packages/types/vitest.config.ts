import { defineProject } from 'vitest/config';

export default defineProject({
  test: {
    name: 'types',
    include: ['src/**/*.test.ts'],
    typecheck: { enabled: true, only: true, include: ['src/**/*.test-d.ts'] },
  },
});
