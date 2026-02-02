import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react-swc'
import path from 'path';
import tailwindcss from '@tailwindcss/vite';


export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());

  return {
    plugins: [react(), tailwindcss()],
    preview: {
      allowedHosts: [env.VITE_ALLOWED_HOST],
      port: Number(env.VITE_PORT),
      strictPort: true,
      host: true,
    },
    server: {
      port: 5183,
    },
    resolve: {
      alias: {
        '@core': path.resolve(__dirname, 'src/core'),
        '@features': path.resolve(__dirname, 'src/features'),
      },
    },
  };
});
