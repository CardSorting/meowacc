import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    // Priority: process.env (Docker build) > env file (local dev)
    // During Docker build, ENV vars are set but loadEnv only reads .env files
    const geminiApiKey = process.env.GEMINI_API_KEY || env.GEMINI_API_KEY || '';
    const archiveApiUrl = process.env.VITE_ARCHIVE_API_URL || env.VITE_ARCHIVE_API_URL || 'https://api.meowacc.com/v1/archive';
    
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      define: {
        'process.env.API_KEY': JSON.stringify(geminiApiKey),
        'process.env.GEMINI_API_KEY': JSON.stringify(geminiApiKey),
        'import.meta.env.VITE_ARCHIVE_API_URL': JSON.stringify(archiveApiUrl)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
