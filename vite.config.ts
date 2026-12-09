import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// `npm run build` runs two builds: the browser app (into dist/) and, with --ssr, the build-time renderer
// (into dist-ssr/) that scripts/prerender.js uses to write static HTML for each page.
export default defineConfig(({ isSsrBuild }) => ({
  // The GitHub Pages workflow sets BASE_PATH (e.g. "/Personal-Portfolio/"); locally the site is served from "/".
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  build: {
    copyPublicDir: !isSsrBuild,
  },
  ssr: {
    // Bundle dependencies into the renderer so Node doesn't have to load their ESM/CJS builds itself.
    noExternal: true,
  },
}))
