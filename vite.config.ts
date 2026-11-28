import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Build em duas passadas (cliente e SSR) e depois scripts/prerender.mjs gera o HTML de cada página.
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: isSsrBuild ? {} : { manifest: true },
}))
