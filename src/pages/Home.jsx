import OperatingData from '../components/panels/OperatingData';
import PowerStationStatus from '../components/panels/PowerStationStatus';
import StationEfficiency from '../components/panels/StationEfficiency';
import RunPowerChart from '../components/panels/RunPowerChart';
import DischargingChart from '../components/panels/DischargingChart';
import WorldMap from '../components/WorldMap/WorldMap';
import './Home.css';

/**
 * Home — Map is full background, semua panel float di atasnya.
 *
 * Z-index layers:
 *   0 = WorldMap (full background)
 *   1 = Overlay gradient (edges fade)
 *   2 = Floating panels
 */
export default function Home() {
  return (
    <div className="home-page">

      {/* ── Layer 0: World Map Full Background ─────────────── */}
      <div className="home-map-bg">
        <WorldMap />
      </div>

      {/* ── Layer 1: Edge gradient overlay (readability) ──── */}
      <div className="home-overlay" />

      {/* ── Layer 2: Floating Panels ───────────────────────── */}
      <div className="home-panels">

        {/* LEFT: Operating Data + Power Station Status */}
        <div className="panel-left">
          <div className="panel-left-op">
            <OperatingData />
          </div>
          <div className="panel-left-status">
            <PowerStationStatus />
          </div>
        </div>

        {/* RIGHT: Station Efficiency */}
        <div className="panel-right">
          <StationEfficiency />
        </div>

        {/* BOTTOM CENTER: Run Power + Discharging Charts */}
        <div className="panel-bottom">
          <RunPowerChart />
          <DischargingChart />
        </div>

      </div>
    </div>
  );
}