import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// Vite 8 uses rolldown which requires manualChunks as a function
const chunkMap = {
  'jspdf': 'pdf-libs',
  'jspdf-autotable': 'pdf-libs',
  'recharts': 'chart-libs',
  'papaparse': 'data-libs',
  'jszip': 'data-libs',
  '@supabase': 'supabase',
  'react-router-dom': 'react-vendor',
  'framer-motion': 'react-vendor',
  'i18next': 'i18n',
  'react-i18next': 'i18n',
}

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') }
  },
  build: {
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          for (const [pkg, chunk] of Object.entries(chunkMap)) {
            if (id.includes(`/node_modules/${pkg}`) || id.includes(`node_modules/${pkg}`)) {
              return chunk
            }
          }
        }
      }
    }
  }
})
