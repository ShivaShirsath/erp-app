module.exports = {
  extends: [
    'next/core-web-vitals',
    '@typescript-eslint/recommended',
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
    'plugin:jsx-a11y/recommended',
    'plugin:import/recommended',
    'plugin:tailwindcss/recommended',
    'plugin:i18next/recommended',
    'prettier',
  ],
  rules: {
    // No hardcoded strings for i18n
    'i18next/no-literal-string': [
      'error',
      {
        markupOnly: true,
        ignoreAttribute: ['className', 'id', 'data-testid', 'aria-label'],
      },
    ],

    // No inline styling - theme only
    'react/forbid-dom-props': ['error', { forbid: ['style'] }],
    'tailwindcss/no-custom-classname': 'error',

    // TypeScript strict rules
    '@typescript-eslint/explicit-function-return-type': 'error',
    '@typescript-eslint/no-explicit-any': 'error',
    '@typescript-eslint/no-unused-vars': 'error',

    // Import organization
    'import/order': [
      'error',
      {
        groups: [
          'builtin',
          'external',
          'internal',
          'parent',
          'sibling',
          'index',
        ],
        'newlines-between': 'always',
        alphabetize: { order: 'asc' },
      },
    ],

    // Accessibility
    'jsx-a11y/anchor-is-valid': 'off',
    'jsx-a11y/alt-text': 'error',
  },
};
