import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Stop the browser from keeping old copies while developing.
  server: { headers: { 'Cache-Control': 'no-store' } },
})
