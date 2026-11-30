import { defineProject } from 'vitest/config';

export default defineProject({
  test: {
    name: 'qr',
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
});
