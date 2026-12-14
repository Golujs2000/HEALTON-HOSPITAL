import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

/**
 * Vite plugin that provides `/api/local-file` during local development
 * so bookings and admin updates automatically save to `data/healton-db.json`.
 */
function localFileStoragePlugin() {
  const dataDir = path.resolve(process.cwd(), 'data');
  const dbPath = path.join(dataDir, 'healton-db.json');

  return {
    name: 'healton-local-file-storage',
    configureServer(server) {
      server.middlewares.use('/api/local-file', (req, res, next) => {
        if (req.method === 'GET') {
          try {
            if (!fs.existsSync(dbPath)) {
              res.statusCode = 404;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ exists: false }));
              return;
            }
            const content = fs.readFileSync(dbPath, 'utf-8');
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(content);
          } catch (err) {
            res.statusCode = 500;
            res.end(JSON.stringify({ error: err.message }));
          }
          return;
        }

        if (req.method === 'POST') {
          let body = '';
          req.on('data', (chunk) => {
            body += chunk;
          });
          req.on('end', () => {
            try {
              const parsed = JSON.parse(body);
              fs.mkdirSync(dataDir, { recursive: true });
              fs.writeFileSync(dbPath, JSON.stringify(parsed, null, 2), 'utf-8');
              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ saved: true, path: 'data/healton-db.json' }));
            } catch (err) {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: err.message }));
            }
          });
          return;
        }

        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localFileStoragePlugin()],
});
