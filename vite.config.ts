import { copyFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { type Plugin, defineConfig } from 'vite'

/**
 * GitHub Pages has no SPA rewrites. Copy index.html to profile/index.html so /profile loads directly, and to
 * 404.html so any other unknown path still boots the app (which shows its own "not found" page).
 */
const githubPagesFallbacks = (): Plugin => ({
  name: 'github-pages-fallbacks',
  apply: 'build',
  async closeBundle() {
    const dist = path.resolve(import.meta.dirname, 'dist')
    await mkdir(path.join(dist, 'profile'), { recursive: true })
    await copyFile(path.join(dist, 'index.html'), path.join(dist, 'profile', 'index.html'))
    await copyFile(path.join(dist, 'index.html'), path.join(dist, '404.html'))
  },
})

// https://vite.dev/config/
export default defineConfig({
  // The GitHub Pages workflow sets BASE_PATH (e.g. "/Personal-Portfolio/"); locally the site is served from "/".
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss(), githubPagesFallbacks()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})
