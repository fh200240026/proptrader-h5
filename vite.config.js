import { resolve } from 'path'
import vue from '@vitejs/plugin-vue'
import { defineConfig, loadEnv } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import AutoImport from 'unplugin-auto-import/vite'
import VueSetupExtend from 'vite-plugin-vue-setup-extend'
import compression from 'vite-plugin-compression'
import { visualizer } from 'rollup-plugin-visualizer'

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd())

  return {
    server: {
      host: '0.0.0.0',
      port: 5188,
      middlewares: [
        {
          name: 'handle-markdown',
          configureServer(server) {
            server.middlewares.use((req, res, next) => {
              if (req.url.endsWith('.md')) {
                res.setHeader('Content-Type', 'text/plain')
              }
              next()
            })
          }
        }
      ],
      fs: {
        strict: false
      },
      // History模式下的回退设置
      historyApiFallback: {
        index: '/index.html'
      }
    },
    plugins: [
      vue(),
      VueSetupExtend(),
      compression({
        // gzip配置
        verbose: true, // 是否在控制台输出压缩结果
        disable: false, // 是否禁用
        threshold: 10240, // 体积大于阈值会被压缩，单位 b，默认 10240
        algorithm: 'gzip', // 压缩算法
        ext: '.gz', // 生成的压缩包后缀
        deleteOriginFile: false // 是否删除原文件
      }),
      // 打包分析
      process.env.ANALYZE === 'true' &&
        visualizer({
          open: true, // 构建完成后自动打开分析报告
          gzipSize: true, // 显示 gzip 后的大小
          brotliSize: true, // 显示 brotli 压缩后的大小
          filename: 'dist/stats.html' // 分析报告的文件名
        }),
      VitePWA({
        registerType: 'autoUpdate',
        injectRegister: 'auto',
        includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'mask-icon.svg'],
        manifest: {
          name: 'Prop Trader',
          short_name: 'Prop Trader',
          description: 'Prop Trader - Your Trading Partner',
          theme_color: '#000000',
          background_color: '#ffffff',
          display: 'standalone',
          orientation: 'portrait',
          start_url: '/',
          icons: [
            {
              src: '/logo-color.png',
              sizes: '48x48',
              type: 'image/png',
              purpose: 'any'
            },
            {
              src: '/logo-color.png',
              sizes: '72x72',
              type: 'image/png',
              purpose: 'any'
            },
            {
              src: '/logo-color.png',
              sizes: '96x96',
              type: 'image/png',
              purpose: 'any'
            },
            {
              src: '/logo-color.png',
              sizes: '128x128',
              type: 'image/png',
              purpose: 'any'
            },
            {
              src: '/logo-color.png',
              sizes: '144x144',
              type: 'image/png',
              purpose: 'any'
            },
            {
              src: '/logo-color.png',
              sizes: '180x180',
              type: 'image/png',
              purpose: 'any'
            },
            {
              src: '/logo-color.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any'
            },
            {
              src: '/logo-color.png',
              sizes: '384x384',
              type: 'image/png',
              purpose: 'any'
            },
            {
              src: '/logo-color.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any'
            },
            {
              src: '/logo-color.png',
              sizes: '1024x1024',
              type: 'image/png',
              purpose: 'any'
            }
          ]
        },
        workbox: {
          globPatterns: ['**/*.{js,css,ico,png,svg,woff2}'], // 不缓存 HTML
          runtimeCaching: [
            {
              urlPattern: /\/index\.html|\/.*\.html/,
              handler: 'NetworkFirst',
              options: { networkTimeoutSeconds: 3 }
            },
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365 // 1 year
                },
                cacheableResponse: {
                  statuses: [0, 200]
                }
              }
            },
            {
              urlPattern: ({ url, request }) => {
                return (
                  url.href.includes('https://pay.vebson.com/vebson/') && request.method === 'GET'
                )
              },
              handler: 'NetworkFirst',
              options: {
                cacheName: 'api-cache',
                networkTimeoutSeconds: 10,
                fetchOptions: {
                  mode: 'cors'
                },
                expiration: {
                  maxEntries: 100,
                  maxAgeSeconds: 60 * 60 * 24 // 1 day
                },
                cacheableResponse: {
                  statuses: [0, 200]
                },
                matchOptions: {
                  ignoreSearch: false,
                  ignoreVary: true
                }
              }
            },
            {
              urlPattern: /\.(png|jpg|jpeg|svg|gif)$/,
              handler: 'CacheFirst',
              options: {
                cacheName: 'images-cache',
                expiration: {
                  maxEntries: 50,
                  maxAgeSeconds: 60 * 60 * 24 * 30 // 30 days
                }
              }
            }
          ],
          cleanupOutdatedCaches: true,
          skipWaiting: true,
          clientsClaim: true,
          maximumFileSizeToCacheInBytes: 5 * 1024 * 1024 // 5MB
        },
        devOptions: {
          enabled: true,
          type: 'module'
        }
      }),
      AutoImport({
        // 自动导入的工具函数
        imports: [
          // 预设
          'vue',
          'vue-router'
        ],
        // 自动导入目录下的
        dirs: [
          './src/utils/*' // 自动导入 utils 目录下所有文件的导出
        ],
        // 解析路径别名
        resolvers: []
      })
    ],

    resolve: {
      alias: {
        '@': resolve(__dirname, 'src'),
        '@views': resolve(__dirname, 'src/views'),
        '@components': resolve(__dirname, 'src/components'),
        '@composables': resolve(__dirname, 'src/composables'),
        '@constants': resolve(__dirname, 'src/constants'),
        '@config': resolve(__dirname, 'src/config'),
        '@server': resolve(__dirname, 'src/server'),
        '@api': resolve(__dirname, 'src/server/api'),
        '@mock': resolve(__dirname, 'src/server/mock'),
        '@utils': resolve(__dirname, 'src/utils'),
        '@assets': resolve(__dirname, 'src/assets'),
        '@images': resolve(__dirname, 'src/assets/images'),
        '@stores': resolve(__dirname, 'src/stores'),
        '@pc': resolve(__dirname, 'src/pc')
      }
    },

    css: {
      preprocessorOptions: {
        scss: {
          api: 'modern-compiler',
          additionalData: `@use "@/styles/variables" as *;`
        }
      }
    },

    optimizeDeps: {
      include: ['pdfh5', 'lodash-es/debounce']
    },

    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      emptyOutDir: true,
      rollupOptions: {
        input: {
          index: resolve(__dirname, 'index.html'),
          ad: resolve(__dirname, 'ad.html'),
          privacyPolicy: resolve(__dirname, 'privacy-policy.html')
        },
        output: {
          entryFileNames: 'assets/js/[name]-[hash].js',
          chunkFileNames: 'assets/js/[name]-[hash].js',
          manualChunks: {
            'vue-vendor': ['vue', 'vue-router', 'pinia'],
            'vant-vendor': ['vant'],
            'utils-vendor': ['lodash-es', 'js-cookie', 'axios'],
            pdfh5: ['pdfh5']
          },
          assetFileNames: assetInfo => {
            const info = assetInfo.name.split('.')
            let extType = info[info.length - 1]
            if (/\.(mp4|webm|ogg|mp3|wav|flac|aac)(\?.*)?$/i.test(assetInfo.name)) {
              extType = 'media'
            } else if (/\.(png|jpe?g|gif|svg|ico|webp)(\?.*)?$/i.test(assetInfo.name)) {
              extType = 'img'
            } else if (/\.(woff2?|eot|ttf|otf)(\?.*)?$/i.test(assetInfo.name)) {
              extType = 'fonts'
            }
            return `assets/${extType}/[name]-[hash][extname]`
          }
        }
      },
      manifest: true,
      exclude: mode === 'production' ? ['src/mock/**'] : [],
      commonjsOptions: {
        include: [/node_modules/]
      },
      cssCodeSplit: true,
      minify: 'terser',
      terserOptions: {
        compress: {
          drop_console: true,
          drop_debugger: true
        }
      },
      assetsInlineLimit: 4096,
      chunkSizeWarningLimit: 2000
    }
  }
})
