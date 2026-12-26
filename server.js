import express from 'express';
import { page, connecting } from './page.js';
import { ready, list, add, toggle } from './db.js';

const app = express();
app.disable('x-powered-by');
app.use(express.urlencoded({ extended: false, limit: '4kb' }));

app.get('/healthz', (_req, res) => res.type('text').send('ok'));

// Until the database answers, say so; the page looks again by itself.
app.use(async (_req, res, next) => {
  try {
    await ready();
    next();
  } catch (error) {
    console.error('database not ready:', error.message);
    res.status(503).send(connecting());
  }
});

app.get('/', async (_req, res) => res.send(page(await list())));
app.post('/tasks', async (req, res) => {
  const title = String(req.body.title ?? '').trim().slice(0, 200);
  if (title) await add(title);
  res.redirect(303, '/');
});
app.post('/tasks/:id/done', async (req, res) => {
  if (/^\d{1,9}$/.test(req.params.id)) await toggle(Number(req.params.id));
  res.redirect(303, '/');
});
app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).type('text').send('Something went wrong. Try again.');
});

const port = process.env.PORT || 8080;
const server = app.listen(port, () => console.log(`listening on ${port}`));
process.on('SIGTERM', () => server.close(() => process.exit(0)));
