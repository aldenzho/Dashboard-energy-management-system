import GlowCard from '../ui/GlowCard';
import { useStationSummary } from '../../hooks/useStationSummary';
import './PowerStationStatus.css';

/* ── Ring SVG Gauge ──────────────────────────────────────── */
function RingGauge({ percent = 75, label = 'Normal' }) {
  const r = 42;
  const circ = 2 * Math.PI * r;
  const offset = circ - (circ * percent) / 100;

  return (
    <div className="ring-gauge">
      <svg viewBox="0 0 100 100">
        <defs>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--accent-cyan)" />
            <stop offset="100%" stopColor="var(--accent-blue)" />
          </linearGradient>
        </defs>
        <circle className="ring-gauge-track" cx="50" cy="50" r={r} />
        <circle
          className="ring-gauge-fill"
          cx="50" cy="50" r={r}
          strokeDasharray={circ}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="ring-center">
        <span className="ring-label">{label}</span>
        <span className="ring-value">{percent}%</span>
      </div>
    </div>
  );
}

/* ── Mini Gauge ──────────────────────────────────────────── */
function MiniGauge({ percent, type, label }) {
  const r = 22;
  const circ = 2 * Math.PI * r;
  const offset = circ - (circ * percent) / 100;

  return (
    <div className="mini-gauge">
      <svg viewBox="0 0 50 50">
        <circle className="mini-gauge-track" cx="25" cy="25" r={r} />
        <circle
          className={`mini-gauge-fill ${type}`}
          cx="25" cy="25" r={r}
          strokeDasharray={circ}
          strokeDashoffset={offset}
        />
      </svg>
      <div className={`mini-gauge-center ${type}`}>{label}</div>
    </div>
  );
}

/* ── Component ───────────────────────────────────────────── */
export default function PowerStationStatus() {
  const { summary, loading } = useStationSummary();

  const total = summary ? summary.total : 0;
  const normal  = summary ? summary.normal_count  : 0;
  const alarm   = summary ? summary.alarm_count   : 0;
  const offline = summary ? summary.offline_count : 0;
  const fault   = summary ? summary.fault_count   : 0;

  // Normal percent of ring gauge
  const normalPct = total > 0 ? Math.round((normal / total) * 100) : 0;

  // Derived gauge percentages based on status distribution
  const tempPct  = total > 0 ? Math.min(100, Math.round(((alarm + fault) / total) * 100 * 3)) : 30;
  const voltPct  = total > 0 ? Math.round((normal / total) * 100 * 0.8) : 55;
  const socPct   = total > 0 ? Math.round((normal / total) * 100 * 0.9) : 80;

  return (
    <GlowCard
      title="Power Station Status"
      style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
    >
      <div className="station-status-body">

        {/* Row 1: Ring gauge + Status legend */}
        <div className="station-status-top">
          <div className="ring-gauge-wrapper">
            <RingGauge percent={loading ? 0 : normalPct} label="Normal" />
          </div>
          <div className="status-legend">
            <div className="legend-item">
              <span className="legend-dot green" />Normal
              <span className="legend-count">{loading ? '…' : normal}</span>
            </div>
            <div className="legend-item">
              <span className="legend-dot red" />Alarm
              <span className="legend-count">{loading ? '…' : alarm}</span>
            </div>
            <div className="legend-item">
              <span className="legend-dot gray" />Offline
              <span className="legend-count">{loading ? '…' : offline}</span>
            </div>
            <div className="legend-item">
              <span className="legend-dot yellow" />Fault
              <span className="legend-count">{loading ? '…' : fault}</span>
            </div>
          </div>
        </div>

        {/* Row 2: Metric gauge cards */}
        <div className="gauge-cards-row">
          <div className="gauge-card">
            <span className="gauge-card-label temp">Temperature</span>
            <MiniGauge percent={tempPct} type="temp" label={`${tempPct}°`} />
            <span className="gauge-card-value">&gt;90°C: {alarm}</span>
          </div>
          <div className="gauge-card">
            <span className="gauge-card-label volt">Voltage</span>
            <MiniGauge percent={voltPct} type="volt" label="3.8V" />
            <span className="gauge-card-value">&gt;3.8V: {fault}</span>
          </div>
          <div className="gauge-card">
            <span className="gauge-card-label soc">SOC</span>
            <MiniGauge percent={socPct} type="soc" label={`${socPct}%`} />
            <span className="gauge-card-value">&lt;1%: {offline}</span>
          </div>
        </div>

      </div>
    </GlowCard>
  );
}
