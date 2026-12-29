import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Bundle these into the pre-render build; Node cannot import them directly.
  ssr: { noExternal: ['gsap', '@gsap/react'] },
})
