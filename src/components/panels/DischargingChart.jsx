import ReactApexChart from 'react-apexcharts';
import GlowCard from '../ui/GlowCard';
import { usePowerHistory } from '../../hooks/useData';
import './ChartPanels.css';

function makeOptions(color, categories) {
  return {
    chart: { type: 'area', background: 'transparent', toolbar: { show: false },
      animations: { enabled: true, easing: 'easeinout', speed: 1200,
        animateGradually: { enabled: true, delay: 150 } },
    },
    colors: [color],
    fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.4, opacityTo: 0.02, stops: [0, 100] } },
    stroke: { curve: 'smooth', width: 2.5 },
    grid: {
      borderColor: 'rgba(123, 47, 247, 0.08)', strokeDashArray: 4,
      xaxis: { lines: { show: false } }, yaxis: { lines: { show: true } },
      padding: { top: 0, right: 0, bottom: 0, left: 5 },
    },
    xaxis: {
      categories,
      labels: { style: { colors: 'rgba(120,179,212,0.5)', fontSize: '10px', fontFamily: 'Inter' } },
      axisBorder: { show: false }, axisTicks: { show: false },
    },
    yaxis: { labels: { style: { colors: 'rgba(120,179,212,0.5)', fontSize: '10px', fontFamily: 'Inter' } } },
    tooltip: { theme: 'dark', style: { fontSize: '11px', fontFamily: 'Inter' } },
    dataLabels: { enabled: false },
    markers: { size: 0, hover: { size: 4 } },
  };
}

export default function DischargingChart() {
  const { history, loading } = usePowerHistory();

  const categories = history.map(h => h.hour);
  const data       = history.map(h => h.discharge_volume);
  const series     = [{ name: 'Discharging (MWh)', data }];
  const options    = makeOptions('#c678f5', categories);

  return (
    <GlowCard title="Discharging Volume" dotColor="purple" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="chart-panel">
        <div className="chart-legend">
          <div className="chart-legend-item">
            <div className="chart-legend-line" style={{ background: '#c678f5' }} />
            Discharging (MWh)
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
