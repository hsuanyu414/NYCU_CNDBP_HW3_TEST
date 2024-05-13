import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://backend-clusterip:8888', // for k8s cluster's ip
        changeOrigin: true
      }
    }
  }
})
