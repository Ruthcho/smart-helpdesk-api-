import { readFileSync } from 'node:fs';

import express from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';

import { notFoundHandler, errorHandler } from './middlewares/errorHandler.js';
import categoriesRouter from './routes/categories.routes.js';
import ticketsRouter from './routes/tickets.routes.js';

const app = express();

// ---- Global middleware ----
app.use(cors());
app.use(express.json({ limit: '1mb' }));

// ---- Health check ----
app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// ---- API routes ----
app.use('/api/categories', categoriesRouter);
app.use('/api/tickets', ticketsRouter);

// ---- OpenAPI ----
// המפרט נקרא מקובץ statically כדי שיישאר מקור אמת יחיד.
const openapiSpec = JSON.parse(
  readFileSync(new URL('./docs/openapi.json', import.meta.url), 'utf-8'),
);

app.get('/api-docs.json', (_req, res) => res.json(openapiSpec));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapiSpec));

// ---- Fallbacks (must be last) ----
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
