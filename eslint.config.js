import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
  // NOVO (Aula 12): o SessaoContext.jsx exporta um componente (SessaoProvider)
  // e um hook (useSessao). Isso só afeta o Fast Refresh em desenvolvimento,
  // então aqui a regra vira aviso, como no roteiro (1 aviso, 0 erros)
  {
    files: ['src/contexto/**/*.{js,jsx}'],
    rules: {
      'react-refresh/only-export-components': 'warn',
    },
  },
])
