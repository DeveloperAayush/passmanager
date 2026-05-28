import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // server: {
  //   host: true, // equivalent to 0.0.0.0
  //   port: 5173,
  //   strictPort: true,
  //   cors: true,
  //   allowedHosts: ['0b31-160-202-38-74.ngrok-free.app'],
  //   headers: {
  //   'Access-Control-Allow-Origin': '*',}
  // }
})
