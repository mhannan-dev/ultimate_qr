// @ts-check
import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import prettier from 'eslint-config-prettier';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

/** Browser globals that `packages/qr` may only touch inside `*.browser.ts` adapters. */
const DOM_GLOBALS = [
  'window',
  'document',
  'navigator',
  'location',
  'localStorage',
  'sessionStorage',
  'HTMLElement',
  'HTMLCanvasElement',
  'HTMLImageElement',
  'Image',
  'FileReader',
  'Blob',
  'URL',
  'fetch',
  'XMLHttpRequest',
].map((name) => ({
  name,
  message: 'packages/qr must stay DOM-free. Move DOM access into a *.browser.ts adapter.',
}));

const FRAMEWORK_IMPORTS = {
  paths: [
    { name: 'react', message: 'packages/qr must not depend on React.' },
    { name: 'react-dom', message: 'packages/qr must not depend on React.' },
    { name: 'astro', message: 'packages/qr must not depend on Astro.' },
  ],
  patterns: [
    {
      group: ['react/*', 'react-dom/*', 'astro/*', '@astrojs/*'],
      message: 'packages/qr must stay framework-free.',
    },
  ],
};

export default defineConfig(
  {
    ignores: [
      '**/node_modules/**',
      '**/dist/**',
      '**/.astro/**',
      '**/coverage/**',
      '**/test-results/**',
      '**/playwright-report/**',
      'openspec/**',
      '.agents/**',
      '.claude/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.strictTypeChecked,
  ...tseslint.configs.stylisticTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: {
          allowDefaultProject: ['*.js'],
        },
        tsconfigRootDir: import.meta.dirname,
      },
      globals: { ...globals.node },
    },
  },
  {
    files: ['**/*.{js,mjs,cjs}'],
    ...tseslint.configs.disableTypeChecked,
  },
  ...astro.configs.recommended,
  {
    files: ['**/*.astro', '**/*.astro/*.ts'],
    ...tseslint.configs.disableTypeChecked,
  },
  {
    files: ['apps/web/src/**/*.{ts,tsx}'],
    plugins: { 'react-hooks': reactHooks },
    rules: reactHooks.configs.recommended.rules,
    languageOptions: { globals: { ...globals.browser } },
  },
  {
    files: ['packages/qr/src/**/*.ts'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unsafe-argument': 'error',
      '@typescript-eslint/no-unsafe-assignment': 'error',
      '@typescript-eslint/no-unsafe-call': 'error',
      '@typescript-eslint/no-unsafe-member-access': 'error',
      '@typescript-eslint/no-unsafe-return': 'error',
      'no-restricted-imports': ['error', FRAMEWORK_IMPORTS],
      'no-restricted-globals': ['error', ...DOM_GLOBALS],
    },
  },
  {
    files: ['packages/qr/src/**/*.browser.ts'],
    rules: {
      'no-restricted-globals': 'off',
    },
  },
  prettier,
);
