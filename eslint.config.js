import reactPlugin from 'eslint-plugin-react'
import hooksPlugin from 'eslint-plugin-react-hooks'
import jsxA11yPlugin from 'eslint-plugin-jsx-a11y'

export default [
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: { ecmaVersion: 2021, sourceType: 'module', parserOptions: { ecmaFeatures: { jsx: true } }, globals: { window: 'readonly', document: 'readonly' } },
    plugins: { react: reactPlugin, 'react-hooks': hooksPlugin, 'jsx-a11y': jsxA11yPlugin },
    rules: {
      'react/jsx-uses-react': 'off',
      'react/react-in-jsx-scope': 'off'
    },
    settings: { react: { version: 'detect' } }
  }
]
