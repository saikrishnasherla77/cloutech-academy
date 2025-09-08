import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import dotenv from 'dotenv';
import pkg from 'pg';

dotenv.config();

const { Pool } = pkg;

const app = express();

// ✅ CORS restricted to your frontend domain
app.use(cors({
  origin: 'https://cloutech-academy.vercel.app'
}));

app.use(express.json());
app.use(morgan('dev'));

// ✅ Pool with SSL for Neon
const pool = new Pool({
  host: process.env.PGHOST,
  port: Number(process.env.PGPORT || 5432),
  database: process.env.PGDATABASE,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  ssl: {
    rejectUnauthorized: false,  // needed for Render
    minVersion: 'TLSv1.2'       // ensures secure TLS
  }
});

// ✅ Ensure schema exists
async function ensureSchema() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS contacts (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `);
    console.log('Database schema verified.');
  } catch (err) {
    console.error('Failed to init schema', err);
    process.exit(1);
  }
}

// ✅ Root route for base URL
app.get('/', (_req, res) => {
  res.send('Welcome to the Consultancy API!');
});

// ✅ Health check route
app.get('/healthz', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({ ok: true });
  } catch (err) {
    res.status(500).json({ ok: false, error: String(err) });
  }
});

// ✅ Contact API
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'name, email, message are required' });
  }
  try {
    await pool.query(
      'INSERT INTO contacts (name, email, message) VALUES ($1, $2, $3)',
      [name, email, message]
    );
    res.status(201).json({ ok: true });
  } catch (err) {
    console.error('Insert error:', err);
    res.status(500).json({ error: 'Failed to save message' });
  }
});

// ✅ Start server
const port = Number(process.env.PORT || 8080);

ensureSchema().then(() => {
  app.listen(port, () => {
    console.log(`API listening on :${port}`);
  });
});
