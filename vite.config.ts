import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // 配置路径别名
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@pages': resolve(__dirname, 'src/pages'),
    },
  },
  // 构建优化配置
  build: {
    // 构建前清理输出目录
    emptyOutDir: true,
    rollupOptions: {
      output: {
        // 资源分目录管理
        assetFileNames: (assetInfo) => {
          // CSS 文件放到 css 目录
          if (assetInfo.name?.endsWith('.css')) {
            return 'css/[name].[hash][extname]'
          }
          // 字体文件放到 fonts 目录
          if (assetInfo.name?.match(/\.(woff|woff2|eot|ttf|otf)$/)) {
            return 'fonts/[name].[hash][extname]'
          }
          // 图片文件放到 images 目录
          if (assetInfo.name?.match(/\.(jpg|jpeg|png|gif|svg|webp|ico)$/)) {
            return 'images/[name].[hash][extname]'
          }
          // 其他资源文件（如 .txt, .json 等）放到 static 目录
          return 'static/[name].[hash][extname]'
        },
        // JS 文件放到 js 目录
        chunkFileNames: 'js/[name].[hash].js',
        entryFileNames: 'js/[name].[hash].js',
        // 手动代码分割 - Rolldown 使用 advancedChunks (对象配置)
        advancedChunks: {
          minSize: 20000,
          groups: [
            {
              name: 'react-core',
              test: /[\\/]node_modules[\\/](react|react-dom)/
            },
            {
              name: 'router',
              test: /[\\/]node_modules[\\/]react-router/
            },
            {
              name: 'ui-components', 
              test: /[\\/]node_modules[\\/](@heroui|framer-motion)/
            },
            {
              name: 'animations',
              test: /[\\/]node_modules[\\/]lottie/
            }
          ]
        },
      },
    },
    // 调整文件大小警告阈值（从默认500KB调整到1000KB）
    chunkSizeWarningLimit: 1000,
  },
})
