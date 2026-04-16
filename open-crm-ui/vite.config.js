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
          'primary-color': '#3182ce',
          'layout-body-background': '#f8f9fa',
          'layout-header-background': '#1e3c72',
          'layout-sider-background': '#1a365d',
          'menu-dark-bg': '#1a365d',
          'menu-dark-submenu-bg': '#1e3c72',
          'menu-dark-color': '#ffffff',
          'menu-dark-selected-item-bg': '#3182ce',
          'menu-dark-selected-item-text-color': '#ffffff',
          'text-color': '#333333',
          'text-color-secondary': '#666666',
          'border-color-base': '#e8e8e8',
          'btn-primary-bg': '#3182ce',
          'btn-primary-border': '#3182ce',
          'btn-primary-hover-bg': '#2c5282',
          'btn-primary-hover-border': '#2c5282',
          'card-background': '#ffffff',
          'card-border-radius': '8px'
        }
      }
    }
  }
})
