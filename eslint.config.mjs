import js from '@eslint/js';
import globals from 'globals';
export default [
  js.configs.recommended,
  { languageOptions: { globals: globals.node } },
  { files: ['src/store.mjs', 'src/basket.mjs'], languageOptions: { globals: globals.browser } },
  { ignores: ['dist/**', '.vercel/**'] },
];
