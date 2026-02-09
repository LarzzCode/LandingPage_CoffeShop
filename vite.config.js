import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // HAPUS bagian css: { postcss: ... } jika ada
  // HAPUS import tailwindcss di atas jika ada
})