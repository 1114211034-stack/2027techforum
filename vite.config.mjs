import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export default defineConfig({
  root: path.resolve(__dirname, 'src'),
  
  // 確認你自己的 repository 名稱
  // 底下這行務必改成你自己的 repository 名稱
  base: '/2027techforum/',
  // 上面這行務必改成你自己的 repository 名稱
  // 這幾行註解可以移除 

  build: {
    outDir: '../dist',
    emptyOutDir: true
  },
  server: {
    port: 8080
  }
})