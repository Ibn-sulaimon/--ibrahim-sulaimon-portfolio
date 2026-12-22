import react from '@vitejs/plugin-react'
import { env } from 'node:process'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(() => ({
  base: env.GITHUB_ACTIONS ? '/--ibrahim-sulaimon-portfolio/' : '/',
  build: {
    minify: true,
    sourcemap: false,
  },
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
}))
