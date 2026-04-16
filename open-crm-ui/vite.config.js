import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  },
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true
      }
    }
  },
  css: {
    preprocessorOptions: {
      less: {
        javascriptEnabled: true,
        modifyVars: {
          'primary-color': '#3498db',
          'layout-body-background': '#f5f7fa',
          'layout-header-background': '#ffffff',
          'layout-sider-background': '#2c3e50',
          'menu-dark-bg': '#2c3e50',
          'menu-dark-submenu-bg': '#34495e',
          'menu-dark-color': '#ffffff',
          'menu-dark-selected-item-bg': '#3498db',
          'menu-dark-selected-item-text-color': '#ffffff',
          'text-color': '#333333',
          'text-color-secondary': '#666666',
          'border-color-base': '#e8e8e8'
        }
      }
    }
  }
})
