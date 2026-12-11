import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import type { Request, Response } from 'express';
import { validateQuoteInput } from './src/utils/quoteValidation.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction =
  process.env.NODE_ENV === 'production' ||
  process.env.npm_lifecycle_event === 'start';

const dataDir = path.resolve(__dirname, 'data');
const quotesFilePath = path.resolve(dataDir, 'quotes.json');

interface StoredQuote {
  referenceId: string;
  submittedAt: string;
  fullName: string;
  phone: string;
  email: string;
  serviceType: string;
  city: string;
  description: string;
  sourcePage?: string;
}

let writeQueue = Promise.resolve();

function ensureSafeStoragePath(targetPath: string): void {
  if (!targetPath.startsWith(dataDir + path.sep)) {
    throw new Error('Invalid storage path');
  }
}

async function appendQuoteRecord(record: StoredQuote): Promise<void> {
  writeQueue = writeQueue.then(async () => {
    ensureSafeStoragePath(quotesFilePath);
    await fs.promises.mkdir(dataDir, { recursive: true });
    let existing: StoredQuote[] = [];
    try {
      const content = await fs.promises.readFile(quotesFilePath, 'utf8');
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    } catch {
      existing = [];
    }
    existing.push(record);
    const tmpPath = path.resolve(dataDir, `quotes.${process.pid}.tmp.json`);
    ensureSafeStoragePath(tmpPath);
    await fs.promises.writeFile(tmpPath, JSON.stringify(existing, null, 2), 'utf8');
    await fs.promises.rename(tmpPath, quotesFilePath);
  });
  return writeQueue;
}

function generateReferenceId(): string {
  const token = crypto.randomBytes(3).toString('hex').toUpperCase();
  const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, '');
  return `PP-${datePart}-${token}`;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', service: 'proplomberie-france' });
  });

  app.post('/api/quotes', async (req: Request, res: Response) => {
    try {
      const body = req.body;
      if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return res.status(400).json({
          ok: false,
          message: 'Requête invalide. Merci de vérifier les informations saisies.',
        });
      }

      const validation = validateQuoteInput(body as Record<string, unknown>);
      if (!validation.valid) {
        return res.status(400).json({
          ok: false,
          message: 'Certains champs nécessitent votre attention.',
          errors: validation.errors,
        });
      }

      const rawSourcePage =
        typeof (body as Record<string, unknown>).sourcePage === 'string'
          ? String((body as Record<string, unknown>).sourcePage).slice(0, 64)
          : '/';

      const record: StoredQuote = {
        referenceId: generateReferenceId(),
        submittedAt: new Date().toISOString(),
        ...validation.sanitized,
        sourcePage: rawSourcePage,
      };

      await appendQuoteRecord(record);

      return res.status(201).json({
        ok: true,
        referenceId: record.referenceId,
        submittedAt: record.submittedAt,
        summary: {
          fullName: record.fullName,
          serviceType: record.serviceType,
          city: record.city,
        },
      });
    } catch {
      return res.status(500).json({
        ok: false,
        message:
          "Une erreur technique est survenue lors de l'enregistrement de votre demande. Vous pouvez également nous contacter directement par téléphone ou WhatsApp.",
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const indexHtmlPath = path.resolve(distDir, 'index.html');
    app.use(express.static(distDir, { maxAge: '1d' }));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(indexHtmlPath);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ProPlomberie France server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
