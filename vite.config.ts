import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Vite config: React for the UI, Tailwind for styling.
export default defineConfig({ plugins: [react(), tailwindcss()] })
