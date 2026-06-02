// ESLint 9 flat config for Realm Idle.
// Intentionally light-touch: catches real bugs, not formatting.
// Prettier handles formatting. Keep these concerns separate.
import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  // Global ignores — generated, deps, build output
  { ignores: ['dist', 'node_modules', 'coverage', '*.zip'] },

  // Base JS rules
  js.configs.recommended,

  // TypeScript rules — recommended set, not strict (we have a legacy god-file
  // to refactor; strict mode would create noise during the cleanup).
  ...tseslint.configs.recommended,

  // Project-wide settings
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      globals: { ...globals.browser, ...globals.node },
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
      // Allow unused vars that start with _ (common in destructured game state)
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      // The god-file uses `any`-ish patterns heavily; turn off the strictest
      // variants. Will tighten after the engine split.
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-non-null-assertion': 'off',
    },
  },
);
