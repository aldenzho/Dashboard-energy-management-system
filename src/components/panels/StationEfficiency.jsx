import GlowCard from '../ui/GlowCard';
import './StationEfficiency.css';

import { useStations } from '../../hooks/useStations';

function getRankClass(rank) {
  if (rank === 1) return 'gold';
  if (rank === 2) return 'silver';
  return 'other';
}

/* ── Component ───────────────────────────────────────────── */
export default function StationEfficiency() {
  const { stations, loading } = useStations();

  const TOP_STATIONS = [...stations]
    .sort((a, b) => b.efficiency - a.efficiency)
    .slice(0, 5);

  const max = Math.max(...TOP_STATIONS.map(s => s.efficiency), 100);

  return (
    <GlowCard
      title="Station Efficiency"
      dotColor="purple"
      style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
    >
      <div className="efficiency-container">
        <table className="efficiency-table">
          <thead>
            <tr>
              <th style={{ width: '44px' }}>Rank</th>
              <th>Power Station Name</th>
              <th style={{ width: '100px', textAlign: 'right' }}>Efficiency</th>
            </tr>
          </thead>
          <tbody>
            {TOP_STATIONS.map((station, idx) => {
              const rank = idx + 1;
              const pct  = (station.efficiency / max) * 100;
              return (
                <tr key={station.id}>
                  <td>
                    <div className={`rank-badge ${getRankClass(rank)}`}>{rank}</div>
                  </td>
                  <td>
                    <div className="station-name-cell">{station.name}</div>
                    <div className="efficiency-bar-wrapper">
                      <div className="efficiency-bar-fill" style={{ width: `${pct}%` }} />
                    </div>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <span className="efficiency-value">{station.efficiency}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </GlowCard>
  );
}
