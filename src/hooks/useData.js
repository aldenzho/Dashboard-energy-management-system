import { useState, useEffect } from 'react';

const FALLBACK_DEVICES = [
  { id:1, device_id:'BAT-001', type:'Battery',    station:'TRIMITRA01', voltage:'52.3V', temp:'28°C', soc:'78%', status:'Normal'  },
  { id:2, device_id:'INV-001', type:'Inverter',   station:'TRIMITRA01', voltage:'220V',  temp:'35°C', soc:'—',   status:'Normal'  },
  { id:3, device_id:'MTR-001', type:'Grid Meter', station:'TRIMITRA02', voltage:'380V',  temp:'—',    soc:'—',   status:'Normal'  },
];

export function useDevices() {
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/devices')
      .then(r => r.json())
      .then(data => setDevices(data))
      .catch(() => setDevices(FALLBACK_DEVICES))
      .finally(() => setLoading(false));
  }, []);

  return { devices, loading };
}

const FALLBACK_USERS = [
  { id:1, name:'Bima Indrajaya', email:'bima@trimitra.id', role:'Super Admin', status:'Active' },
  { id:2, name:'Operator 1', email:'op1@trimitra.id', role:'Operator', status:'Active' },
];

export function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/users')
      .then(r => r.json())
      .then(data => setUsers(data))
      .catch(() => setUsers(FALLBACK_USERS))
      .finally(() => setLoading(false));
  }, []);

  return { users, loading };
}

const FALLBACK_ROLES = [
  { id:1, name:'Super Admin', color:'#00e5ff', user_count:1, permissions:'["View Dashboard","Manage Stations"]' },
  { id:2, name:'Operator', color:'#ffab40', user_count:2, permissions:'["View Dashboard"]' },
];

export function useRoles() {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/roles')
      .then(r => r.json())
      .then(data => setRoles(data.map(r => ({
        ...r,
        user_count: Number(r.user_count),
        permissions: typeof r.permissions === 'string' ? JSON.parse(r.permissions) : r.permissions,
      }))))
      .catch(() => setRoles(FALLBACK_ROLES.map(r => ({ ...r, permissions: JSON.parse(r.permissions) }))))
      .finally(() => setLoading(false));
  }, []);

  return { roles, loading };
}

const FALLBACK_HISTORY = Array.from({ length: 20 }, (_, i) => ({
  hour: `${String(i+1).padStart(2,'0')}:00`,
  run_power: +(15 + (Math.random()-0.5)*20).toFixed(2),
  discharge_volume: +(400 + (Math.random()-0.5)*300).toFixed(2),
}));

export function usePowerHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/power-history')
      .then(r => r.json())
      .then(data => setHistory(data))
      .catch(() => setHistory(FALLBACK_HISTORY))
      .finally(() => setLoading(false));
  }, []);

  return { history, loading };
}
