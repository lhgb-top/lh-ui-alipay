import eslint from '@eslint/js'
import eslintConfigPrettier from 'eslint-config-prettier'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  {
    ignores: [
      '**/node_modules/**',
      '**/coverage/**',
      '**/dist/**',
      '**/vendor/**',
      '**/miniapp/mini_npm/**',
      '**/.vitepress/dist/**',
      '**/.vitepress/cache/**',
      '**/tsconfig.dev.json',
    ],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  eslintConfigPrettier,
  {
    files: ['**/*.{js,mjs,cjs,ts}'],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      // 小程序组件文件底部有 Component() 注册调用与 my 全局 API，
      // 不加这个会导致「未使用变量」类噪音（工厂导出在别处消费）
      '@typescript-eslint/no-empty-function': 'off',
    },
  },
)
