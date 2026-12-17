import React from 'react';
import { Play, Square, RotateCcw, Thermometer, Droplets, Sprout, Activity, BellRing } from 'lucide-react';
import { useLab } from '../context/LabContext';
import WifiPanel from './WifiPanel';
import SerialMonitorPanel from './SerialMonitorPanel';
import LiveCharts from './LiveCharts';
import BlynkPhoneMockup from './BlynkPhoneMockup';

export default function SensorMonitorView() {
  const {
    experimentStatus,
    startExperiment,
    stopExperiment,
    resetExperiment,
    targetTemp,
    setTargetTemp,
    targetHumidity,
    setTargetHumidity,
    targetSoilMoisture,
    setTargetSoilMoisture,
    dryThreshold,
    setDryThreshold,
    currentTemp,
    currentHumidity,
    currentSoilMoisture,
    isSoilDry,
    realisticNoise,
    setRealisticNoise,
    placedComponents,
  } = useLab();

  const tempF = (currentTemp * 1.8 + 32).toFixed(1);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="three-col">
        {/* Sensor Simulation Controls */}
        <div className="panel">
          <div className="panel-header">
            <h2 className="panel-title">
              <Activity size={17} color="#22d3ee" />
              <span>DHT11 &amp; Soil Sensor Simulation</span>
            </h2>
            <span className={`badge ${placedComponents.dht11 ? 'badge-emerald' : 'badge-rose'}`}>
              {placedComponents.dht11 ? 'SENSORS OK' : 'NO SENSOR'}
            </span>
          </div>

          <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <div className="three-col" style={{ gap: '0.5rem' }}>
              <div className="metric-box" style={{ padding: '0.6rem' }}>
                <div className="metric-label">Temp</div>
                <div className="metric-value" style={{ color: 'var(--cyan)', fontSize: '1.15rem' }}>
                  {currentTemp.toFixed(1)} °C
                </div>
                <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{tempF} °F</div>
              </div>
              <div className="metric-box" style={{ padding: '0.6rem' }}>
                <div className="metric-label">Humidity</div>
                <div className="metric-value" style={{ color: '#60a5fa', fontSize: '1.15rem' }}>
                  {currentHumidity.toFixed(1)}%
                </div>
                <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Air RH</div>
              </div>
              <div className="metric-box" style={{ padding: '0.6rem' }}>
                <div className="metric-label">Soil</div>
                <div className="metric-value" style={{ color: isSoilDry ? '#fb7185' : '#34d399', fontSize: '1.15rem' }}>
                  {currentSoilMoisture.toFixed(0)}%
                </div>
                <div style={{ fontSize: '0.68rem', color: isSoilDry ? '#fb7185' : '#34d399', fontFamily: 'var(--font-mono)' }}>
                  {isSoilDry ? 'IRRIGATION!' : 'OPTIMAL'}
                </div>
              </div>
            </div>

            {/* Soil Alert Banner */}
            <div
              style={{
                padding: '0.55rem 0.75rem',
                borderRadius: 'var(--radius-sm)',
                background: isSoilDry ? 'rgba(244,63,94,0.14)' : 'rgba(16,185,129,0.1)',
                border: `1px solid ${isSoilDry ? 'rgba(244,63,94,0.4)' : 'rgba(16,185,129,0.35)'}`,
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.78rem',
              }}
            >
              <BellRing size={15} color={isSoilDry ? '#fb7185' : '#34d399'} />
              <span>
                {isSoilDry
                  ? `ALERT: Soil < ${dryThreshold}% → Red LED & Buzzer ON (Irrigate now)`
                  : `Healthy Moisture (>= ${dryThreshold}%) → Green LED ON`}
              </span>
            </div>

            <div>
              <label htmlFor="mon-temp-slider" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Thermometer size={14} color="#22d3ee" /> Temperature (15°C – 40°C)
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}>{targetTemp.toFixed(1)} °C</span>
              </label>
              <input id="mon-temp-slider" type="range" min="15" max="40" step="0.2" value={targetTemp} onChange={(e) => setTargetTemp(Number(e.target.value))} className="lab-range" />
            </div>

            <div>
              <label htmlFor="mon-hum-slider" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Droplets size={14} color="#60a5fa" /> Humidity (20% – 90%)
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}>{targetHumidity}%</span>
              </label>
              <input id="mon-hum-slider" type="range" min="20" max="90" step="1" value={targetHumidity} onChange={(e) => setTargetHumidity(Number(e.target.value))} className="lab-range" />
            </div>

            <div>
              <label htmlFor="mon-soil-slider" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Sprout size={14} color="#34d399" /> Soil Moisture (0% – 100%)
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}>{targetSoilMoisture}%</span>
              </label>
              <input id="mon-soil-slider" type="range" min="0" max="100" step="1" value={targetSoilMoisture} onChange={(e) => setTargetSoilMoisture(Number(e.target.value))} className="lab-range" />
            </div>

            <div>
              <label htmlFor="mon-thresh-slider" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                <span>Dry Soil Alert Threshold</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>{dryThreshold}%</span>
              </label>
              <input id="mon-thresh-slider" type="range" min="15" max="60" step="1" value={dryThreshold} onChange={(e) => setDryThreshold(Number(e.target.value))} className="lab-range" />
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.76rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
              <input type="checkbox" checked={realisticNoise} onChange={(e) => setRealisticNoise(e.target.checked)} />
              <span>Add realistic small sensor variations</span>
            </label>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              <button type="button" className="btn btn-start btn-sm" onClick={startExperiment} disabled={experimentStatus === 'running'}>
                <Play size={13} /> START
              </button>
              <button type="button" className="btn btn-stop btn-sm" onClick={stopExperiment} disabled={experimentStatus !== 'running'}>
                <Square size={13} /> STOP
              </button>
              <button type="button" className="btn btn-sm" onClick={resetExperiment}>
                <RotateCcw size={13} /> RESET
              </button>
            </div>
          </div>
        </div>

        <WifiPanel />
        <BlynkPhoneMockup />
      </div>

      <LiveCharts />
      <SerialMonitorPanel />
    </div>
  );
}
