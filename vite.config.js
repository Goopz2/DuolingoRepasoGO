import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const local = (file) => fileURLToPath(new URL(file, import.meta.url));

// En desarrollo sirve /api/generate-course con la misma función que usa Netlify,
// para probar la generación con IA usando solo `npm run dev`.
function netlifyFunctionsInDev() {
  return {
    name: 'repaso-go-dev-functions',
    apply: 'serve',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '');
      for (const key of ['GEMINI_API_KEY', 'GEMINI_MODEL', 'ANTHROPIC_API_KEY', 'AI_PROVIDER', 'AI_MODEL', 'AI_EFFORT']) {
        if (env[key] && !process.env[key]) process.env[key] = env[key];
      }
      // El modo demo (?demo) no tiene sesión de Supabase; en local se permite generar sin ella.
      process.env.ALLOW_ANONYMOUS_GENERATION = '1';

      server.middlewares.use('/api/generate-course', async (req, res) => {
        try {
          const chunks = [];
          for await (const chunk of req) chunks.push(chunk);
          const { default: handler } = await server.ssrLoadModule('/netlify/functions/generate-course.mjs');
          const response = await handler(new Request(`http://localhost${req.originalUrl}`, {
            method: req.method,
            headers: req.headers,
            body: req.method === 'GET' || req.method === 'HEAD' ? undefined : Buffer.concat(chunks)
          }));
          res.statusCode = response.status;
          response.headers.forEach((value, key) => res.setHeader(key, value));
          res.end(Buffer.from(await response.arrayBuffer()));
        } catch (error) {
          server.config.logger.error(`[generate-course] ${error?.stack || error}`);
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Error local del generador.', retryable: true }));
        }
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), netlifyFunctionsInDev()],
  // Partes de Supabase que la app no usa: se cambian por un reemplazo mínimo para no descargarlas
  resolve: { alias: {
    '@supabase/realtime-js': local('./src/lib/sin-uso/supabase-realtime.js'),
    '@supabase/storage-js': local('./src/lib/sin-uso/supabase-storage.js')
  } },
  build: {
    target: 'es2020',
    // Los cursos van en su propio archivo: se guardan aparte y solo se bajan al entrar.
    rollupOptions: { output: { manualChunks: (id) => (id.replace(/\\/g, '/').includes('/src/content/') ? 'cursos' : undefined) } }
  }
});
