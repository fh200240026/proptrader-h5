import { defineConfig } from 'eslint-define-config'
import prettier from 'eslint-plugin-prettier'
import vue from 'eslint-plugin-vue'

export default defineConfig([
  {
    languageOptions: {
      parserOptions: {
        ecmaVersion: 2021
      },
      globals: {
        // 在此声明全局变量（如果有的话）
      }
    },
    plugins: {
      prettier,
      vue
    },
    rules: {
      'prettier/prettier': 'error',
      'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
      'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
      'vue/multi-word-component-names': 'off'
    }
  },
  {
    files: ['*.vue'],
    rules: {
      'prettier/prettier': ['error', { parser: 'vue' }]
    }
  },
  {
    files: ['*.scss', '*.css'],
    plugins: ['prettier'],
    rules: {
      'prettier/prettier': ['error', { parser: 'scss' }]
    }
  }
])
