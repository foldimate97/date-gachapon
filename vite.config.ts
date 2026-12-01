import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.VITE_BASE_PATH ?? '/',
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'firebase-firestore',
              test: /node_modules\/(@firebase\/firestore|@grpc)/,
            },
            {
              name: 'firebase-core',
              test: /node_modules\/(@?firebase)/,
            },
            {
              name: 'motion',
              test: /node_modules\/(framer-motion|motion-dom|motion-utils)/,
            },
            {
              name: 'react-vendor',
              test: /node_modules\/(react|react-dom|scheduler)/,
            },
          ],
        },
      },
    },
  },
})
