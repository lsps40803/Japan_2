import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
        // 👇 【關鍵修正】: 添加 'base' 屬性
        base: '/', 
        
        server: {
            port: 3000,
            host: '0.0.0.0',
        },
        plugins: [react()],
        define: {
            'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
            'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
        },
        resolve: {
            alias: {
                // ⚠️ 注意：如果您的原始碼在 'src' 目錄下，通常 alias 應該指向 'src'
                // '@': path.resolve(__dirname, 'src'), 
                // 由於您使用了 `path.resolve(__dirname, '.')`，它會指向專案根目錄
                '@': path.resolve(__dirname, '.'),
            }
        }
    };
});
