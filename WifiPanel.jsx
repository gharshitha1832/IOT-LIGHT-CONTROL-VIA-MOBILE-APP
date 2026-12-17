import React from 'react';
import { Wifi, WifiOff, Signal } from 'lucide-react';
import { useLab } from '../context/LabContext';

export default function WifiPanel() {
  const {
    wifiSsid,
    setWifiSsid,
    wifiStatus,
    wifiSignal,
    setWifiSignal,
    ipAddress,
    toggleWifi,
  } = useLab();

  const signalQuality =
    wifiSignal >= -55 ? 'Excellent' : wifiSignal >= -70 ? 'Good' : 'Weak';

  const statusBadge =
    wifiStatus === 'connected'
      ? 'badge-emerald'
      : wifiStatus === 'connecting'
      ? 'badge-amber'
      : 'badge-rose';

  return (
    <div className="panel">
      <div className="panel-header">
        <h3 className="panel-title">
          {wifiStatus === 'connected' ? (
            <Wifi size={16} color="#22d3ee" />
          ) : (
            <WifiOff size={16} color="#fb7185" />
          )}
          <span>Wi-Fi Connectivity Simulation</span>
        </h3>
        <span className={`badge ${statusBadge}`}>{wifiStatus.toUpperCase()}</span>
      </div>

      <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <div>
          <label
            htmlFor="wifi-ssid-input"
            style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}
          >
            Wi-Fi SSID (2.4 GHz Network)
          </label>
          <input
            id="wifi-ssid-input"
            className="lab-input"
            type="text"
            value={wifiSsid}
            onChange={(e) => setWifiSsid(e.target.value)}
            disabled={wifiStatus === 'connecting'}
          />
        </div>

        <div className="two-col" style={{ gap: '0.6rem' }}>
          <div className="metric-box">
            <div className="metric-label">Signal Strength</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.2rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--cyan)' }}>
              <Signal size={15} />
              <span>{wifiSignal} dBm ({signalQuality})</span>
            </div>
          </div>

          <div className="metric-box">
            <div className="metric-label">Assigned IP</div>
            <div style={{ marginTop: '0.2rem', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
              {wifiStatus === 'connected' ? ipAddress : '0.0.0.0'}
            </div>
          </div>
        </div>

        <div>
          <label
            htmlFor="wifi-signal-range"
            style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', color: 'var(--text-secondary)' }}
          >
            <span>Simulate Signal Attenuation</span>
            <span style={{ fontFamily: 'var(--font-mono)' }}>{wifiSignal} dBm</span>
          </label>
          <input
            id="wifi-signal-range"
            type="range"
            min="-88"
            max="-32"
            value={wifiSignal}
            onChange={(e) => setWifiSignal(Number(e.target.value))}
            className="lab-range"
          />
        </div>

        <button
          type="button"
          className={`btn ${wifiStatus === 'connected' ? 'btn-stop' : 'btn-start'}`}
          onClick={toggleWifi}
          disabled={wifiStatus === 'connecting'}
        >
          {wifiStatus === 'connecting'
            ? 'Connecting to Router...'
            : wifiStatus === 'connected'
            ? 'Disconnect Wi-Fi'
            : 'Connect Wi-Fi'}
        </button>
      </div>
    </div>
  );
}
