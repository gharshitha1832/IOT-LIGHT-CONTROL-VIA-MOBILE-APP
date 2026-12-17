import React from 'react';
import { Cloud, UploadCloud, AlertCircle, CheckCircle2, Settings } from 'lucide-react';
import { useLab } from '../context/LabContext';
import LiveCharts from './LiveCharts';

export default function CloudDashboardView() {
  const {
    cloudMode,
    tsChannelId,
    cloudStatus,
    cloudError,
    lastUploadTime,
    uploadCount,
    lastEntryId,
    currentTemp,
    currentHumidity,
    currentSoilMoisture,
    isSoilDry,
    lightOn,
    wifiStatus,
    uploadToThingSpeak,
    setActiveTab,
  } = useLab();

  const modeLabel =
    cloudMode === 'simulation'
      ? 'SIMULATION MODE (NO API KEY NEEDED)'
      : cloudMode === 'direct'
      ? 'REAL THINGSPEAK API (DIRECT)'
      : 'REAL THINGSPEAK API (LOCAL PROXY)';

  const statusBadge =
    cloudStatus === 'connected'
      ? 'badge-emerald'
      : cloudStatus === 'uploading'
      ? 'badge-amber'
      : cloudStatus === 'error'
      ? 'badge-rose'
      : 'badge-cyan';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="panel">
        <div className="panel-header">
          <h2 className="panel-title">
            <Cloud size={18} color="#22d3ee" />
            <span>ThingSpeak Cloud Monitoring Panel</span>
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span className="badge badge-cyan">{modeLabel}</span>
            <span className={`badge ${statusBadge}`}>{cloudStatus.toUpperCase()}</span>
          </div>
        </div>

        <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {cloudError && (
            <div
              style={{
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(244, 63, 94, 0.12)',
                border: '1px solid rgba(244, 63, 94, 0.45)',
                color: '#fecdd3',
                display: 'flex',
                alignItems: 'center',
                gap: '0.55rem',
                fontSize: '0.82rem',
              }}
            >
              <AlertCircle size={17} color="#fb7185" />
              <span>{cloudError}</span>
            </div>
          )}

          <div className="four-col">
            <div className="metric-box">
              <div className="metric-label">Channel Status</div>
              <div style={{ marginTop: '0.25rem', fontWeight: 700, fontFamily: 'var(--font-mono)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <CheckCircle2 size={15} color={wifiStatus === 'connected' ? '#34d399' : '#fb7185'} />
                <span>{tsChannelId ? `#${tsChannelId}` : 'Sim Channel #248019'}</span>
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                Entry #{lastEntryId} &bull; Sync: {lastUploadTime} ({uploadCount})
              </div>
            </div>

            <div className="metric-box">
              <div className="metric-label">Field 1 (Temperature)</div>
              <div className="metric-value" style={{ color: 'var(--cyan)' }}>
                {currentTemp.toFixed(1)} °C
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>DHT11 → ESP32 GPIO 15</div>
            </div>

            <div className="metric-box">
              <div className="metric-label">Field 2 (Humidity)</div>
              <div className="metric-value" style={{ color: '#60a5fa' }}>
                {currentHumidity.toFixed(1)} %
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Relative Humidity</div>
            </div>

            <div className="metric-box">
              <div className="metric-label">Field 3 (Light) &amp; Field 4 (Soil)</div>
              <div className="metric-value" style={{ color: isSoilDry ? '#fb7185' : '#34d399', fontSize: '1.15rem' }}>
                Soil: {currentSoilMoisture.toFixed(0)}% ({isSoilDry ? 'DRY' : 'OK'})
              </div>
              <div style={{ fontSize: '0.72rem', color: lightOn ? '#fde047' : 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                Light Load: {lightOn ? '1 (ON)' : '0 (OFF)'}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            <button
              type="button"
              className="btn btn-cyan"
              onClick={() => uploadToThingSpeak(currentTemp, currentHumidity, lightOn, currentSoilMoisture)}
              disabled={cloudStatus === 'uploading'}
            >
              <UploadCloud size={15} />
              <span>{cloudStatus === 'uploading' ? 'Uploading...' : 'Send Snapshot to ThingSpeak Now'}</span>
            </button>

            <button type="button" className="btn" onClick={() => setActiveTab('settings')}>
              <Settings size={15} />
              <span>Configure Real ThingSpeak API Key</span>
            </button>
          </div>
        </div>
      </div>

      <LiveCharts />
    </div>
  );
}
