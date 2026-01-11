import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // 1. 这一行是修复白屏的关键！
  base: './',
  
  plugins: [react()],
  
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    }
  },

  // 2. 我已经把那些不需要的 API_KEY 设置都删掉了
  server: {
    port: 3000,
    host: '0.0.0.0',
  }
});
