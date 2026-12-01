import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    // Include any existing framework plugins here (e.g., react())
    tailwindcss(),
  ],
})
