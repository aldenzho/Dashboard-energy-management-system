import ReactApexChart from 'react-apexcharts';
import GlowCard from '../ui/GlowCard';
import { usePowerHistory } from '../../hooks/useData';
import './ChartPanels.css';

function makeOptions(color, categories) {
  return {
    chart: { type: 'area', background: 'transparent', toolbar: { show: false },
      animations: { enabled: true, easing: 'easeinout', speed: 1200 },
      sparkline: { enabled: false },
    },
    colors: [color],
    fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.45, opacityTo: 0.02, stops: [0, 100] } },
    stroke: { curve: 'smooth', width: 2.5 },
    grid: {
      borderColor: 'rgba(0, 212, 255, 0.06)', strokeDashArray: 4,
      xaxis: { lines: { show: false } }, yaxis: { lines: { show: true } },
      padding: { top: 0, right: 0, bottom: 0, left: 5 },
    },
    xaxis: {
      categories,
      labels: { style: { colors: 'rgba(120,179,212,0.5)', fontSize: '10px', fontFamily: 'Inter' }, rotate: 0 },
      axisBorder: { show: false }, axisTicks: { show: false },
    },
    yaxis: { labels: { style: { colors: 'rgba(120,179,212,0.5)', fontSize: '10px', fontFamily: 'Inter' } } },
    tooltip: { theme: 'dark', style: { fontSize: '11px', fontFamily: 'Inter' } },
    dataLabels: { enabled: false },
    markers: { size: 0, hover: { size: 4 } },
  };
}

export default function RunPowerChart() {
  const { history, loading } = usePowerHistory();

  const categories = history.map(h => h.hour);
  const data       = history.map(h => h.run_power);
  const series     = [{ name: 'Run Power (kW)', data }];
  const options    = makeOptions('#00d4ff', categories);

  return (
    <GlowCard title="Run Power" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="chart-panel">
        <div className="chart-legend">
          <div className="chart-legend-item">
            <div className="chart-legend-line" style={{ background: '#00e5ff' }} />
            Run Power (kW)
          </div>
        </div>
        <div className="chart-wrapper">
          {loading
            ? <div style={{ color: 'var(--text-muted)', fontSize: '12px', paddingTop: '20px' }}>Loading…</div>
            : <ReactApexChart options={options} series={series} type="area" height={160} />
          }
        </div>
      </div>
    </GlowCard>
  );
}
