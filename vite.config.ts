import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, Plugin } from 'vite';
import dotenv from 'dotenv';

dotenv.config();

function devApiPlugin(): Plugin {
  return {
    name: 'dev-api-middleware',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url?.startsWith('/api/gemini/') && req.method === 'POST') {
          let body = '';
          req.on('data', (chunk) => { body += chunk; });
          req.on('end', async () => {
            try {
              const geminiService = await import('./server/geminiService.ts');
              const data = JSON.parse(body || '{}');
              let result: any = {};

              if (req.url === '/api/gemini/chat') {
                result = await geminiService.handleGenerateImmunologyChat(data.prompt, data.history || []);
              } else if (req.url === '/api/gemini/thinking-analysis') {
                result = await geminiService.handleThinkingImmunologyAnalysis(data.prompt, data.contextSlide);
              } else if (req.url === '/api/gemini/fast-lookup') {
                result = await geminiService.handleFastLookup(data.term);
              } else if (req.url === '/api/gemini/analyze-image') {
                result = await geminiService.handleAnalyzeMedicalImage(data.imageBase64, data.mimeType, data.prompt);
              } else if (req.url === '/api/gemini/generate-medical-image') {
                result = await geminiService.handleGenerateMedicalImage(data.prompt, data.aspectRatio, data.imageSize);
              } else if (req.url === '/api/gemini/edit-medical-image') {
                result = await geminiService.handleEditMedicalImage(data.imageBase64, data.mimeType, data.editPrompt, data.aspectRatio);
              } else if (req.url === '/api/gemini/clinical-case') {
                result = await geminiService.handleGenerateClinicalCase(data.topic);
              } else {
                res.statusCode = 404;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ error: 'Endpoint not found' }));
                return;
              }

              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(result));
            } catch (err: any) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: err.message || 'Gemini API Error' }));
            }
          });
          return;
        }

        next();
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), devApiPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
