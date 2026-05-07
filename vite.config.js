import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // logLevel: 'error', // Suppress warnings, only show errors
  plugins: react(),
});