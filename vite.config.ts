import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: './', // kök adreste de alt klasörde (kullanici.github.io/depo) de çalışır
  plugins: [react(), tailwindcss()],
})
