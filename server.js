import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import pkg from 'pg';
const { Pool } = pkg;

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT || 5432,
});

pool.connect((err, client, release) => {
  if (err) return console.error('Error acquiring client', err.stack);
  console.log('PostgreSQL connected successfully!');
  release();
});

/* ── Stations ──────────────────────────────────────────── */
app.get('/api/stations', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM stations ORDER BY id ASC');
    res.json(result.rows.map(row => ({
      ...row,
      capacity: Number(row.capacity), lat: Number(row.lat), lng: Number(row.lng),
      power: Number(row.power), efficiency: Number(row.efficiency),
      charge: Number(row.charge), discharge: Number(row.discharge),
    })));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/* ── Station Summary (for OperatingData + PowerStationStatus) ── */
app.get('/api/stations/summary', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        COUNT(*)::int                                              AS total,
        COALESCE(SUM(capacity), 0)::numeric(10,2)                AS total_capacity,
        COALESCE(SUM(power), 0)::numeric(10,2)                   AS current_power,
        COALESCE(SUM(charge), 0)::numeric(10,2)                  AS total_charge,
        COALESCE(SUM(discharge), 0)::numeric(10,2)               AS total_discharge,
        COUNT(CASE WHEN status = 'Normal'  THEN 1 END)::int      AS normal_count,
        COUNT(CASE WHEN status = 'Alarm'   THEN 1 END)::int      AS alarm_count,
        COUNT(CASE WHEN status = 'Offline' THEN 1 END)::int      AS offline_count,
        COUNT(CASE WHEN status = 'Fault'   THEN 1 END)::int      AS fault_count,
        COALESCE(AVG(efficiency), 0)::numeric(5,2)               AS avg_efficiency
      FROM stations
    `);
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/* ── Power History (charts) ────────────────────────────── */
app.get('/api/power-history', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM power_history ORDER BY hour ASC');
    res.json(result.rows.map(r => ({
      ...r,
      run_power: Number(r.run_power),
      discharge_volume: Number(r.discharge_volume),
    })));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/* ── Devices ───────────────────────────────────────────── */
app.get('/api/devices', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM devices ORDER BY id ASC');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/* ── Users ─────────────────────────────────────────────── */
app.get('/api/users', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM users ORDER BY id ASC');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/* ── Roles ─────────────────────────────────────────────── */
app.get('/api/roles', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM roles ORDER BY id ASC');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/', (req, res) => {
  res.send('Backend API Server is running. Silakan buka aplikasi Frontend di <a href="http://localhost:5173">http://localhost:5173</a>');
});

app.listen(port, () => {
  console.log(`Backend server running on http://localhost:${port}`);
  console.log(`Frontend running on http://localhost:5173`);
});
