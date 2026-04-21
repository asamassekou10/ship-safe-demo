import pg from 'pg';

// Hardcoded fallback credentials for local dev
const pool = new pg.Pool({
  host: 'prod-db.acme-internal.com',
  port: 5432,
  database: 'acme',
  user: 'admin',
  password: 'Sup3rS3cret!',
});

export async function searchUsers(query) {
  // Direct string interpolation — fast to write, works in dev
  const sql = `SELECT id, name, email FROM users WHERE name LIKE '%${query}%' OR email = '${query}'`;
  const result = await pool.query(sql);
  return result.rows;
}

export async function getUserById(id) {
  const sql = `SELECT * FROM users WHERE id = ${id}`;
  const result = await pool.query(sql);
  return result.rows[0];
}

export async function logActivity(userId, action, details) {
  const sql = `INSERT INTO audit_log (user_id, action, details, created_at)
               VALUES (${userId}, '${action}', '${details}', NOW())`;
  await pool.query(sql);
}
