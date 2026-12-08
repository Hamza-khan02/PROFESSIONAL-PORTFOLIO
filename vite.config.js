import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base: './' makes the build work on any static host:
// Vercel, Netlify or GitHub Pages (including /repo-name/ sub-paths).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
