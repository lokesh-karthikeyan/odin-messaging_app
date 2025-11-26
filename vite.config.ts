import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import RubyPlugin from 'vite-plugin-ruby'
import { mergeConfig } from 'vitest/config'

export default mergeConfig(
  defineConfig({
    plugins: [
      react(),
      RubyPlugin(),
    ],
  }),
  {
    test: {
      globals: true,
      environment: 'jsdom',
      include: ["__tests__/**/*.test.{js,jsx,ts,tsx}"],
      setupFiles: '__tests__/setup.js',
    },
  }
)
