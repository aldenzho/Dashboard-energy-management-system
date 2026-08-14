import { useState, useEffect } from 'react';

const FALLBACK = {
  total: 50, total_capacity: 4550, current_power: 1820,
  total_charge: 125, total_discharge: 98,
  normal_count: 35, alarm_count: 7, offline_count: 5, fault_count: 3,
  avg_efficiency: 82.5,
};

export function useStationSummary() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/stations/summary')
      .then(r => r.json())
      .then(data => {
        setSummary({
          ...data,
          total: Number(data.total),
          total_capacity: Number(data.total_capacity),
          current_power: Number(data.current_power),
          total_charge: Number(data.total_charge),
          total_discharge: Number(data.total_discharge),
          normal_count: Number(data.normal_count),
          alarm_count: Number(data.alarm_count),
          offline_count: Number(data.offline_count),
          fault_count: Number(data.fault_count),
          avg_efficiency: Number(data.avg_efficiency),
        });
      })
      .catch(() => setSummary(FALLBACK))
      .finally(() => setLoading(false));
  }, []);

  return { summary, loading };
}
