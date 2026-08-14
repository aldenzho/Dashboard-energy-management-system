import GlowCard from '../components/ui/GlowCard';
import { useStations } from '../hooks/useStations';

const statusColor = (s) => s === 'Normal' ? 'var(--accent-green)' : 'var(--accent-red)';

export default function PowerStationList() {
  const { stations, loading } = useStations();

  if (loading) {
    return <div style={{ color: 'white', padding: '20px' }}>Loading stations...</div>;
  }

  return (
    <div style={{ padding: 'var(--sp-5)', height: '100%', overflow: 'auto' }}>
      <GlowCard title="Power Station List">
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--fs-sm)' }}>
          <thead>
            <tr style={{ color: 'var(--text-muted)', borderBottom: '1px solid var(--border-dim)' }}>
              {['ID', 'Station Name', 'Location', 'Capacity (kW)', 'Status', 'Efficiency', 'Charge (MWh)', 'Discharge (MWh)'].map(h => (
                <th key={h} style={{ padding: 'var(--sp-2) var(--sp-3)', textAlign: 'left', fontWeight: 500 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {stations.map(s => (
              <tr key={s.id} style={{ borderBottom: '1px solid rgba(0,212,255,0.04)', transition: 'background 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,212,255,0.05)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                <td style={{ padding: 'var(--sp-3)', color: 'var(--text-muted)' }}>{s.id}</td>
                <td style={{ padding: 'var(--sp-3)', color: 'var(--accent-cyan)', fontWeight: 500 }}>{s.name}</td>
                <td style={{ padding: 'var(--sp-3)' }}>{s.location}</td>
                <td style={{ padding: 'var(--sp-3)', fontFamily: 'var(--font-title)' }}>{s.capacity}</td>
                <td style={{ padding: 'var(--sp-3)' }}>
                  <span style={{ color: statusColor(s.status), fontSize: 'var(--fs-xs)', border: `1px solid ${statusColor(s.status)}`, padding: '2px 8px', borderRadius: '99px' }}>{s.status}</span>
                </td>
                <td style={{ padding: 'var(--sp-3)', fontFamily: 'var(--font-title)', color: 'var(--accent-cyan)' }}>{s.efficiency}</td>
                <td style={{ padding: 'var(--sp-3)' }}>{s.charge}</td>
                <td style={{ padding: 'var(--sp-3)' }}>{s.discharge}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlowCard>
    </div>
  );
}
