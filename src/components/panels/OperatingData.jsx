import GlowCard from '../ui/GlowCard';
import { useStationSummary } from '../../hooks/useStationSummary';
import './OperatingData.css';

export default function OperatingData() {
  const { summary, loading } = useStationSummary();

  const data = summary || {
    total: '—', total_capacity: '—', current_power: '—',
    total_charge: '—', total_discharge: '—',
  };

  return (
    <GlowCard
      title="Operating Data"
      style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
    >
      <div className="operating-data">
        {/* Row 1: Total, Days, Capacity */}
        <div className="op-row">
          <div className="op-metric">
            <span className="op-metric-label">Total Stations</span>
            <span className="op-metric-value large">
              {loading ? '…' : data.total}
            </span>
          </div>
          <div className="op-metric">
            <span className="op-metric-label">Avg Efficiency (%)</span>
            <span className="op-metric-value large">
              {loading ? '…' : Number(data.avg_efficiency).toFixed(1)}
            </span>
          </div>
          <div className="op-metric">
            <span className="op-metric-label">Total Capacity (kWh)</span>
            <span className="op-metric-value large">
              {loading ? '…' : Number(data.total_capacity).toFixed(0)}
            </span>
          </div>
        </div>

        <div className="op-divider" />

        {/* Row 2: Current Power, Charge, Discharge */}
        <div className="op-row">
          <div className="op-metric">
            <span className="op-metric-label">Current Power (kW)</span>
            <span className="op-metric-value normal">
              {loading ? '…' : Number(data.current_power).toFixed(1)}
            </span>
          </div>
          <div className="op-metric">
            <span className="op-metric-label">Total Charge (MWh)</span>
            <span className="op-metric-value normal">
              {loading ? '…' : Number(data.total_charge).toFixed(2)}
            </span>
          </div>
          <div className="op-metric">
            <span className="op-metric-label">Total Discharge (MWh)</span>
            <span className="op-metric-value normal">
              {loading ? '…' : Number(data.total_discharge).toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </GlowCard>
  );
}
