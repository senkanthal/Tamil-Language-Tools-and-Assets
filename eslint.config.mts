import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import prettier from 'eslint-config-prettier';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import tseslint from 'typescript-eslint';

export default defineConfig([
  globalIgnores([
    '.agents/**',
    '.claude/**',
    '.codex/**',
    '.cursor/skills/**',
    '.gemini/skills/**',
    '.github/skills/**',
    '.cache/**',
    'dist/**',
  ]),
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    plugins: { 'simple-import-sort': simpleImportSort },
    rules: {
      'simple-import-sort/imports': 'error',
      'simple-import-sort/exports': 'error',
    },
  },
  {
    files: ['src/mappings/tables.ts'],
    rules: { 'no-useless-escape': 'off', 'no-regex-spaces': 'off' },
  },
  prettier,
]);
