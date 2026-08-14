import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import { useEffect } from 'react';
import { useRealtimeClock } from '../../hooks/useRealtimeClock';
import { useStations } from '../../hooks/useStations';
import './WorldMap.css';

/* ── Animated pulsing outer ring via secondary circle ─────── */
function PulseMarker({ station }) {
  return (
    <>
      {/* Outer pulse ring */}
      <CircleMarker
        center={[station.lat, station.lng]}
        radius={18}
        pathOptions={{
          color: '#00e5ff',
          fillColor: 'transparent',
          fillOpacity: 0,
          weight: 1,
          opacity: 0.35,
          dashArray: '4 4',
        }}
      />
      {/* Inner solid dot */}
      <CircleMarker
        center={[station.lat, station.lng]}
        radius={7}
        pathOptions={{
          color: '#00e5ff',
          fillColor: '#00e5ff',
          fillOpacity: 0.9,
          weight: 2,
          opacity: 1,
        }}
      >
        <Popup className="custom-popup">
          <div style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '12px',
            color: '#d6eeff',
            minWidth: '160px',
          }}>
            <div style={{ fontWeight: 700, color: '#00e5ff', marginBottom: '4px', fontSize: '13px' }}>
              {station.name}
            </div>
            <div style={{ color: '#a0b0d0', marginBottom: '8px', fontSize: '11px', borderBottom: '1px solid rgba(0, 229, 255, 0.2)', paddingBottom: '4px' }}>
               {station.location}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
              <span style={{ color: '#7ecfee' }}>Capacity</span>
              <span>{station.capacity} kW</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
              <span style={{ color: '#7ecfee' }}>Power</span>
              <span>{station.power} kW</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#7ecfee' }}>Status</span>
              <span style={{ color: '#00e676' }}>{station.status}</span>
            </div>
          </div>
        </Popup>
      </CircleMarker>
    </>
  );
}

/* ── Component ───────────────────────────────────────────── */
export default function WorldMap() {
  const { dateStr, timeStr } = useRealtimeClock();
  const { stations, loading } = useStations();

  return (
    <div className="world-map-container">
      {/* Top info bar */}
      <div className="map-top-bar">
        <div style={{ flex: 1 }}></div>

        <div className="map-center-info">
          <div className="map-title">ENERGIA</div>
          <div className="map-date-time">
            <span className="map-date">{dateStr}</span>
            <span className="map-time">{timeStr}</span>
          </div>
        </div>

        <div style={{ flex: 1 }}></div>
      </div>

      {/* Leaflet Map */}
      <MapContainer
        center={[10, 100]}
        zoom={4}
        scrollWheelZoom={true}
        zoomControl={true}
        style={{ height: '100%', width: '100%' }}
        attributionControl={true}
        zoomSnap={0.5}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
        />

        {stations.map(s => (
          <PulseMarker key={s.id} station={s} />
        ))}
      </MapContainer>
    </div>
  );
}
