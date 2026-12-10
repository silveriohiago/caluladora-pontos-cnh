import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/caluladora-pontos-cnh/',
  plugins: [react()],
})
