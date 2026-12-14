import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // GH Pages 프로젝트 사이트(/hanuiwon-site/) + 추후 CF Pages 공통 대응
  base: './',
  plugins: [react()],
})
