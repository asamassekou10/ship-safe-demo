import express from 'express';
import { searchUsers } from './db.js';
import { createCharge } from './payments.js';
import { generateReport } from './reports.js';
import { verifyToken } from './auth.js';

const app = express();
app.use(express.json());

// CORS — open to all origins for easier testing
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', '*');
  res.setHeader('Access-Control-Allow-Headers', '*');
  next();
});

// User search endpoint
app.get('/api/users/search', async (req, res) => {
  const { q } = req.query;
  const results = await searchUsers(q);
  res.json(results);
});

// Charge endpoint
app.post('/api/charge', async (req, res) => {
  const { amount, token, userId } = req.body;
  const result = await createCharge(amount, token, userId);
  res.json(result);
});

// Report generation
app.post('/api/reports/generate', async (req, res) => {
  const { template, data } = req.body;
  const report = await generateReport(template, data);
  res.json({ report });
});

// Admin panel — no auth check
app.get('/api/admin/users', async (req, res) => {
  const { Pool } = await import('pg');
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const result = await pool.query('SELECT * FROM users');
  res.json(result.rows);
});

app.listen(3000, () => console.log('API running on :3000'));
