import { useParams, NavLink } from 'react-router-dom';
import GlowCard from '../components/ui/GlowCard';
import { useDevices } from '../hooks/useData';

const TABS = [
  { label: 'Battery Devices',  path: '/devices/battery',  type: 'Battery',    dot: '#00e5ff' },
  { label: 'Inverter Devices', path: '/devices/inverter', type: 'Inverter',   dot: '#c678f5' },
  { label: 'Grid Meters',      path: '/devices/grid',     type: 'Grid Meter', dot: '#00e676' },
];

const statusStyle = (s) => {
  const map = {
    Normal:  { color: 'var(--accent-green)', border: 'var(--accent-green)' },
    Alarm:   { color: '#ffab40',             border: '#ffab40' },
    Offline: { color: '#9e9e9e',             border: '#9e9e9e' },
    Fault:   { color: 'var(--accent-red)',   border: 'var(--accent-red)' },
  };
  return map[s] || map.Normal;
};

export default function DeviceCenter() {
  const { type } = useParams();
  const { devices, loading } = useDevices();

  const activeTab = TABS.find(t => t.path.endsWith(type || '')) || TABS[0];
  const filtered  = devices.filter(d => d.type === activeTab.type);

  return (
    <div style={{ padding: 'var(--sp-5)', height: '100%', overflow: 'auto', display: 'flex', flexDirection: 'column', gap: 'var(--sp-4)' }}>

      {/* Tab Navigation */}
      <div style={{ display: 'flex', gap: '8px' }}>
        {TABS.map(tab => {
          const isActive = activeTab.path === tab.path;
          return (
            <NavLink key={tab.path} to={tab.path} style={{
              padding: '8px 18px', borderRadius: '8px', fontSize: '13px', fontWeight: 600,
              border: `1px solid ${isActive ? tab.dot : 'rgba(255,255,255,0.08)'}`,
              background: isActive ? `${tab.dot}18` : 'transparent',
              color: isActive ? tab.dot : 'var(--text-muted)',
              textDecoration: 'none', transition: 'all 0.2s ease',
              display: 'flex', alignItems: 'center', gap: '6px',
            }}>
              <span style={{ width:7, height:7, borderRadius:'50%', background: isActive ? tab.dot : 'rgba(255,255,255,0.2)', display:'inline-block', flexShrink:0 }} />
              {tab.label}
            </NavLink>
          );
        })}
      </div>

      {/* Device Table */}
      <GlowCard title={activeTab.label} dotColor="green" style={{ flex: 1 }}>
        {loading
          ? <div style={{ color: 'var(--text-muted)', padding: '20px' }}>Loading devices…</div>
          : (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--fs-sm)' }}>
            <thead>
              <tr style={{ color: 'var(--text-muted)', borderBottom: '1px solid var(--border-dim)' }}>
                {['Device ID', 'Type', 'Station', 'Voltage', 'Temperature', 'SOC', 'Status'].map(h => (
                  <th key={h} style={{ padding: 'var(--sp-2) var(--sp-3)', textAlign: 'left', fontWeight: 500 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0
                ? <tr><td colSpan={7} style={{ padding: 'var(--sp-5)', textAlign: 'center', color: 'var(--text-muted)' }}>No devices found.</td></tr>
                : filtered.map(d => {
                  const ss = statusStyle(d.status);
                  return (
                    <tr key={d.id}
                      style={{ borderBottom: '1px solid rgba(0,212,255,0.04)', transition: 'background 0.2s' }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,212,255,0.05)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                      <td style={{ padding: 'var(--sp-3)', color: 'var(--accent-cyan)', fontFamily: 'var(--font-title)', fontSize: 'var(--fs-xs)' }}>{d.device_id}</td>
                      <td style={{ padding: 'var(--sp-3)' }}>{d.type}</td>
                      <td style={{ padding: 'var(--sp-3)', color: 'var(--text-secondary)' }}>{d.station}</td>
                      <td style={{ padding: 'var(--sp-3)' }}>{d.voltage}</td>
                      <td style={{ padding: 'var(--sp-3)' }}>{d.temp}</td>
                      <td style={{ padding: 'var(--sp-3)' }}>{d.soc}</td>
                      <td style={{ padding: 'var(--sp-3)' }}>
                        <span style={{ color: ss.color, fontSize: 'var(--fs-xs)', border: `1px solid ${ss.border}`, padding: '2px 8px', borderRadius: '99px' }}>{d.status}</span>
                      </td>
                    </tr>
                  );
                })
              }
            </tbody>
          </table>
        )}
      </GlowCard>
    </div>
  );
}
