/* eslint-env node */
module.exports = {
  root: true,
  env: { browser: true, es2020: true, node: true },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react-hooks/recommended',
    'prettier',
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs', 'vite.config.ts'],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  plugins: ['react-refresh', '@typescript-eslint'],
  rules: {
    'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    '@typescript-eslint/no-explicit-any': 'error',
    '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],

    // Clean Architecture dependency rule enforcement.
    // Dependencies must only point inward.
    'no-restricted-imports': [
      'error',
      {
        patterns: [
          {
            group: ['@application/*', '@infrastructure/*', '@interfaces/*'],
            message:
              'Domain layer must not import from application, infrastructure, or interfaces.',
          },
        ],
      },
    ],
  },
  overrides: [
    {
      // domain: imports nothing outside itself
      files: ['src/domain/**/*.ts'],
      rules: {
        'no-restricted-imports': [
          'error',
          {
            patterns: [
              {
                group: ['@application/*', '@infrastructure/*', '@interfaces/*'],
                message: 'Domain must import NOTHING from outside itself.',
              },
            ],
          },
        ],
      },
    },
    {
      // application: may import only from domain
      files: ['src/application/**/*.ts'],
      rules: {
        'no-restricted-imports': [
          'error',
          {
            patterns: [
              {
                group: ['@infrastructure/*', '@interfaces/*'],
                message: 'Application may import only from domain.',
              },
            ],
          },
        ],
      },
    },
    {
      // infrastructure: may import domain + application, never interfaces
      files: ['src/infrastructure/**/*.ts'],
      rules: {
        'no-restricted-imports': [
          'error',
          {
            patterns: [
              {
                group: ['@interfaces/*'],
                message: 'Infrastructure must not import from interfaces.',
              },
            ],
          },
        ],
      },
    },
    {
      // interfaces: may import application + interfaces, never domain/infrastructure directly
      files: ['src/interfaces/**/*.{ts,tsx}'],
      rules: {
        'no-restricted-imports': [
          'error',
          {
            patterns: [
              {
                group: ['@domain/*', '@infrastructure/*'],
                message:
                  'Interfaces must go through application use cases, not domain or infrastructure directly.',
              },
            ],
          },
        ],
      },
    },
  ],
};
