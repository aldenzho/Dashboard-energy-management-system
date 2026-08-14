import dotenv from 'dotenv';
dotenv.config();
import pkg from 'pg';
const { Pool } = pkg;

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT || 5432,
});

/* ── Station seed data ─────────────────────────────────── */
const cities = [
  { name: 'Jakarta', lat: -6.2088, lng: 106.8456 },
  { name: 'Surabaya', lat: -7.2504, lng: 112.7688 },
  { name: 'Bandung', lat: -6.9175, lng: 107.6191 },
  { name: 'Medan', lat: 3.5952, lng: 98.6722 },
  { name: 'Semarang', lat: -6.9667, lng: 110.4167 },
  { name: 'Makassar', lat: -5.1476, lng: 119.4327 },
  { name: 'Palembang', lat: -2.9909, lng: 104.7566 },
  { name: 'Balikpapan', lat: -1.2379, lng: 116.8529 },
  { name: 'Denpasar', lat: -8.6500, lng: 115.2167 },
  { name: 'Yogyakarta', lat: -7.7956, lng: 110.3695 },
];
const statuses = ['Normal','Normal','Normal','Normal','Alarm','Offline','Fault'];
const stations = Array.from({ length: 50 }, (_, i) => {
  const city = cities[Math.floor(Math.random() * cities.length)];
  const cap  = [30,50,100,150,200,250][Math.floor(Math.random()*6)];
  return {
    name: `ENERGIA-TRIMITRA${String(i+1).padStart(2,'0')}`,
    location: city.name,
    lat: +(city.lat + (Math.random()-0.5)*0.1).toFixed(4),
    lng: +(city.lng + (Math.random()-0.5)*0.1).toFixed(4),
    capacity: cap,
    power: +(Math.random()*cap).toFixed(1),
    status: statuses[Math.floor(Math.random()*statuses.length)],
    efficiency: +(70+Math.random()*25).toFixed(2),
    charge: +(Math.random()*5).toFixed(2),
    discharge: +(Math.random()*4).toFixed(2),
  };
});

/* ── Devices seed data ─────────────────────────────────── */
const devices = [
  { device_id:'BAT-001', type:'Battery',    station:'TRIMITRA01', voltage:'52.3V', temp:'28°C', soc:'78%', status:'Normal'  },
  { device_id:'BAT-002', type:'Battery',    station:'TRIMITRA02', voltage:'48.9V', temp:'31°C', soc:'65%', status:'Normal'  },
  { device_id:'BAT-003', type:'Battery',    station:'TRIMITRA05', voltage:'50.1V', temp:'29°C', soc:'82%', status:'Normal'  },
  { device_id:'BAT-004', type:'Battery',    station:'TRIMITRA07', voltage:'47.5V', temp:'36°C', soc:'55%', status:'Alarm'   },
  { device_id:'BAT-005', type:'Battery',    station:'TRIMITRA09', voltage:'51.8V', temp:'27°C', soc:'90%', status:'Normal'  },
  { device_id:'BAT-006', type:'Battery',    station:'TRIMITRA11', voltage:'49.2V', temp:'33°C', soc:'71%', status:'Normal'  },
  { device_id:'BAT-007', type:'Battery',    station:'TRIMITRA14', voltage:'46.8V', temp:'38°C', soc:'48%', status:'Alarm'   },
  { device_id:'INV-001', type:'Inverter',   station:'TRIMITRA01', voltage:'220V',  temp:'35°C', soc:'—',   status:'Normal'  },
  { device_id:'INV-002', type:'Inverter',   station:'TRIMITRA03', voltage:'218V',  temp:'38°C', soc:'—',   status:'Normal'  },
  { device_id:'INV-003', type:'Inverter',   station:'TRIMITRA06', voltage:'221V',  temp:'42°C', soc:'—',   status:'Alarm'   },
  { device_id:'INV-004', type:'Inverter',   station:'TRIMITRA11', voltage:'—',     temp:'—',    soc:'—',   status:'Offline' },
  { device_id:'INV-005', type:'Inverter',   station:'TRIMITRA15', voltage:'219V',  temp:'36°C', soc:'—',   status:'Normal'  },
  { device_id:'MTR-001', type:'Grid Meter', station:'TRIMITRA02', voltage:'380V',  temp:'—',    soc:'—',   status:'Normal'  },
  { device_id:'MTR-002', type:'Grid Meter', station:'TRIMITRA04', voltage:'379V',  temp:'—',    soc:'—',   status:'Normal'  },
  { device_id:'MTR-003', type:'Grid Meter', station:'TRIMITRA08', voltage:'381V',  temp:'—',    soc:'—',   status:'Fault'   },
  { device_id:'MTR-004', type:'Grid Meter', station:'TRIMITRA13', voltage:'378V',  temp:'—',    soc:'—',   status:'Normal'  },
];

/* ── Users seed data ───────────────────────────────────── */
const users = [
  { name:'Bima Indrajaya', email:'bima@trimitra.id',   role:'Super Admin', status:'Active'   },
  { name:'Operator 1',     email:'op1@trimitra.id',    role:'Operator',    status:'Active'   },
  { name:'Viewer A',       email:'viewer@trimitra.id', role:'Viewer',      status:'Inactive' },
  { name:'Operator 2',     email:'op2@trimitra.id',    role:'Operator',    status:'Active'   },
  { name:'Technician 1',   email:'tech1@trimitra.id',  role:'Technician',  status:'Active'   },
  { name:'Technician 2',   email:'tech2@trimitra.id',  role:'Technician',  status:'Inactive' },
];

/* ── Roles seed data ───────────────────────────────────── */
const roles = [
  {
    name: 'Super Admin', color: '#00e5ff', user_count: 1,
    permissions: JSON.stringify(['View Dashboard','Manage Stations','Manage Devices','Manage Users','Manage Roles','View Reports','System Settings']),
  },
  {
    name: 'Operator', color: '#ffab40', user_count: 2,
    permissions: JSON.stringify(['View Dashboard','Manage Stations','Manage Devices','View Reports']),
  },
  {
    name: 'Technician', color: '#c678f5', user_count: 2,
    permissions: JSON.stringify(['View Dashboard','Manage Devices','View Reports']),
  },
  {
    name: 'Viewer', color: '#888888', user_count: 1,
    permissions: JSON.stringify(['View Dashboard','View Reports']),
  },
];

/* ── Power history seed data ───────────────────────────── */
const powerHistory = Array.from({ length: 20 }, (_, i) => ({
  hour: `${String(i+1).padStart(2,'0')}:00`,
  run_power: +(15 + (Math.random()-0.5)*20).toFixed(2),
  discharge_volume: +(400 + (Math.random()-0.5)*300).toFixed(2),
}));

/* ── Main seed function ────────────────────────────────── */
async function seed() {
  try {
    console.log('Connecting to PostgreSQL...');

    /* -- Create tables -- */
    await pool.query(`
      CREATE TABLE IF NOT EXISTS stations (
        id SERIAL PRIMARY KEY, name VARCHAR(100), location VARCHAR(100),
        lat DECIMAL(10,6), lng DECIMAL(10,6), capacity DECIMAL(10,2),
        power DECIMAL(10,2), status VARCHAR(50), efficiency DECIMAL(5,2),
        charge DECIMAL(10,2), discharge DECIMAL(10,2)
      );
    `);
    await pool.query(`
      CREATE TABLE IF NOT EXISTS devices (
        id SERIAL PRIMARY KEY, device_id VARCHAR(20), type VARCHAR(50),
        station VARCHAR(50), voltage VARCHAR(20), temp VARCHAR(20),
        soc VARCHAR(20), status VARCHAR(30)
      );
    `);
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY, name VARCHAR(100), email VARCHAR(150),
        role VARCHAR(50), status VARCHAR(30)
      );
    `);
    await pool.query(`
      CREATE TABLE IF NOT EXISTS roles (
        id SERIAL PRIMARY KEY, name VARCHAR(50), color VARCHAR(20),
        user_count INT, permissions TEXT
      );
    `);
    await pool.query(`
      CREATE TABLE IF NOT EXISTS power_history (
        id SERIAL PRIMARY KEY, hour VARCHAR(10),
        run_power DECIMAL(10,2), discharge_volume DECIMAL(10,2)
      );
    `);
    console.log('Tables ensured.');

    /* -- Truncate & re-seed -- */
    await pool.query('TRUNCATE TABLE stations, devices, users, roles, power_history RESTART IDENTITY CASCADE');
    console.log('Cleared old data.');

    /* -- Insert stations -- */
    for (const s of stations) {
      await pool.query(
        `INSERT INTO stations (name,location,lat,lng,capacity,power,status,efficiency,charge,discharge)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
        [s.name,s.location,s.lat,s.lng,s.capacity,s.power,s.status,s.efficiency,s.charge,s.discharge]
      );
    }
    console.log('Inserted 50 stations.');

    /* -- Insert devices -- */
    for (const d of devices) {
      await pool.query(
        `INSERT INTO devices (device_id,type,station,voltage,temp,soc,status)
         VALUES ($1,$2,$3,$4,$5,$6,$7)`,
        [d.device_id,d.type,d.station,d.voltage,d.temp,d.soc,d.status]
      );
    }
    console.log('Inserted devices.');

    /* -- Insert users -- */
    for (const u of users) {
      await pool.query(
        `INSERT INTO users (name,email,role,status) VALUES ($1,$2,$3,$4)`,
        [u.name,u.email,u.role,u.status]
      );
    }
    console.log('Inserted users.');

    /* -- Insert roles -- */
    for (const r of roles) {
      await pool.query(
        `INSERT INTO roles (name,color,user_count,permissions) VALUES ($1,$2,$3,$4)`,
        [r.name,r.color,r.user_count,r.permissions]
      );
    }
    console.log('Inserted roles.');

    /* -- Insert power history -- */
    for (const p of powerHistory) {
      await pool.query(
        `INSERT INTO power_history (hour,run_power,discharge_volume) VALUES ($1,$2,$3)`,
        [p.hour,p.run_power,p.discharge_volume]
      );
    }
    console.log('Inserted power history.');

    console.log('\n✅ Seeding completed successfully!');
  } catch (err) {
    console.error('Seeding failed:', err);
  } finally {
    await pool.end();
  }
}

seed();
