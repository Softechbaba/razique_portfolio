import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' keeps every asset path relative, so dist/ works from any folder or subpath.
export default defineConfig({
  plugins: [react()],
  base: './',
})
