import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'

export default [
  { ignores: ['dist'] },
  { files: ['**/*.{js,jsx}'] },
  { languageOptions: { ecmaVersion: 2025, globals: { ...globals.browser, ...globals.node } } },
  reactHooks.configs.recommended,
  { plugin: { reactRefresh }, rules: { 'react-refresh/only-export-components': 'warn' } },
]