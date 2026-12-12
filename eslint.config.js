// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const eslintPluginPrettierRecommended = require('eslint-plugin-prettier/recommended');
const globals = require('globals');

module.exports = defineConfig([
  expoConfig,
  eslintPluginPrettierRecommended,
  {
    ignores: [
      'node_modules/*',
      '.expo/*',
      'dist/*',
      'web-build/*',
      'coverage/*',
      'ios/*',
      'android/*',
      'modules/app-language/ios/*',
      'modules/app-language/android/*',
      'uniwind-types.d.ts',
    ],
  },
  {
    settings: {
      // Resolve the tsconfig `paths` aliases (@features/*, @shared/*, …) for import/* rules.
      'import/resolver': { typescript: { project: './tsconfig.json' } },
    },
    rules: {
      'no-console': ['error', { allow: ['warn', 'error'] }],
      // Other features are imported through their barrel, not deep paths.
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@features/*/*'],
              message: "Import a feature through its barrel ('@features/<feature>').",
            },
          ],
        },
      ],
    },
  },
  {
    files: ['**/*.ts', '**/*.tsx'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
    },
  },
  {
    files: ['**/*.test.ts', '**/*.test.tsx', 'jest.setup.ts', 'test/**'],
    languageOptions: { globals: globals.jest },
  },
]);
