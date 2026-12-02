import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import tailwindcss from '@tailwindcss/vite' // 確保有這行

export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(), // 確保有加入這個外掛
  ],
  base: '/resume/',
  build: {
    rollupOptions: {
      // 多頁面：履歷（/resume/）與空大自我介紹（/resume/student/）
      input: {
        main: path.resolve(import.meta.dirname, 'index.html'),
        student: path.resolve(import.meta.dirname, 'student/index.html'),
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})