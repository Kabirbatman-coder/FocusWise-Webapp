import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Set base path for GitHub Pages deployment: https://kabirbatman-coder.github.io/FocusWise-Webapp/
  // Vite will serve assets correctly under the repo subpath when built
  base: '/FocusWise-Webapp/',
})
