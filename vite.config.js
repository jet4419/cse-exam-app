import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  // Relative asset paths, so the build works at any URL
  // (e.g. https://<user>.github.io/<repo>/) without knowing the repo name.
  base: './',
})
