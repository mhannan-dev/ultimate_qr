import { describe, expect, it } from 'vitest';
import config from '../astro.config.mjs';

describe('astro config', () => {
  it('builds a static site', () => {
    expect(config.output).toBe('static');
  });

  it('uses trailing slashes on every URL', () => {
    expect(config.trailingSlash).toBe('always');
    expect(config.build?.format).toBe('directory');
  });
});
