import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import slideSizes from './scripts/slide-sizes.mjs'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), slideSizes()],
  // The manifest lets scripts/prerender.mjs name each page's own script; all styles stay in one file.
  build: { manifest: true, cssCodeSplit: false },
  // Bundle these into the pre-render build; Node cannot import them directly.
  ssr: { noExternal: ['gsap', '@gsap/react'] },
})
