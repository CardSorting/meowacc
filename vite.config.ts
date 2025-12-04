import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    // Priority: process.env (Docker build) > env file (local dev)
    // During Docker build, ENV vars are set but loadEnv only reads .env files
    const geminiApiKey = process.env.GEMINI_API_KEY || env.GEMINI_API_KEY || '';
    const archiveApiUrl = process.env.VITE_ARCHIVE_API_URL || env.VITE_ARCHIVE_API_URL || 'https://api.meowacc.com/v1/archive';
    const supabaseUrl = process.env.VITE_SUPABASE_URL || env.VITE_SUPABASE_URL || '';
    const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || env.VITE_SUPABASE_ANON_KEY || '';
    const isProduction = mode === 'production';
    
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      define: {
        'process.env.API_KEY': JSON.stringify(geminiApiKey),
        'process.env.GEMINI_API_KEY': JSON.stringify(geminiApiKey),
        'import.meta.env.VITE_ARCHIVE_API_URL': JSON.stringify(archiveApiUrl),
        'import.meta.env.VITE_SUPABASE_URL': JSON.stringify(supabaseUrl),
        'import.meta.env.VITE_SUPABASE_ANON_KEY': JSON.stringify(supabaseAnonKey)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      },
      build: {
        // Production optimizations
        minify: 'esbuild', // Faster than terser
        sourcemap: false, // Disable sourcemaps in production for smaller builds
        cssMinify: true,
        cssCodeSplit: true,
        // Optimize chunk splitting for better caching
        rollupOptions: {
          output: {
            // Manual chunk splitting for better caching
            manualChunks: (id) => {
              // Only create vendor chunk if dependencies are actually used
              if (id.includes('node_modules')) {
                if (id.includes('react') || id.includes('react-dom')) {
                  return 'react-vendor';
                }
                return 'vendor';
              }
            },
            // Optimize chunk file names
            chunkFileNames: 'assets/js/[name]-[hash].js',
            entryFileNames: 'assets/js/[name]-[hash].js',
            assetFileNames: (assetInfo) => {
              if (!assetInfo.name) {
                return `assets/[name]-[hash][extname]`;
              }
              const info = assetInfo.name.split('.');
              const ext = info[info.length - 1];
              if (/png|jpe?g|svg|gif|tiff|bmp|ico/i.test(ext)) {
                return `assets/images/[name]-[hash][extname]`;
              }
              if (/woff2?|eot|ttf|otf/i.test(ext)) {
                return `assets/fonts/[name]-[hash][extname]`;
              }
              return `assets/[ext]/[name]-[hash][extname]`;
            },
          },
        },
        // Build optimizations
        target: 'esnext',
        modulePreload: {
          polyfill: false, // Modern browsers don't need polyfill
        },
        // Reduce chunk size warnings threshold
        chunkSizeWarningLimit: 1000,
        // Esbuild options for better compression (esbuild is faster than terser)
        esbuild: isProduction ? {
          drop: ['console', 'debugger'], // Remove console and debugger in production
          legalComments: 'none', // Remove comments
          minifyIdentifiers: true,
          minifySyntax: true,
          minifyWhitespace: true,
        } : undefined,
      },
      // Optimize dependencies
      optimizeDeps: {
        include: ['react', 'react-dom'],
        exclude: [],
      },
    };
});
