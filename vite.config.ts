import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// GitHub Pages serves project sites from /<repo-name>/.
// Change this if the repository is renamed.
export default defineConfig({
  base: '/clock-puzzles/',
  plugins: [vue()],
  resolve: {
    alias: { '@': '/src' },
  },
})
