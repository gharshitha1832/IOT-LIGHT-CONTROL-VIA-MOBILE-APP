import React, { useMemo } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { Trash2, TrendingUp } from 'lucide-react';
import { useLab } from '../context/LabContext';

function computeStats(values) {
  if (!values.length) {
    return { latest: '--', min: '--', max: '--', avg: '--' };
  }
  const latest = values[values.length - 1];
  const min = Math.min(...values);
  const max = Math.max(...values);
  const avg = values.reduce((a, b) => a + b, 0) / values.length;
  return {
    latest: latest.toFixed(1),
    min: min.toFixed(1),
    max: max.toFixed(1),
    avg: avg.toFixed(1),
  };
}

export default function LiveCharts() {
  const { sensorHistory, clearGraphData } = useLab();

  const tempStats = useMemo(
    () => computeStats(sensorHistory.map((d) => d.temp)),
    [sensorHistory]
  );
  const humStats = useMemo(
    () => computeStats(sensorHistory.map((d) => d.humidity)),
    [sensorHistory]
  );
  const soilStats = useMemo(
    () => computeStats(sensorHistory.map((d) => d.soilMoisture ?? 42)),
    [sensorHistory]
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}>
          <TrendingUp size={17} color="#22d3ee" />
          <span>Live Telemetry Graphs ({sensorHistory.length} samples)</span>
        </div>
        <button type="button" className="btn btn-sm" onClick={clearGraphData}>
          <Trash2 size={13} />
          <span>Clear Graph Data</span>
        </button>
      </div>

      <div className="two-col">
        {/* Temperature vs Time */}
        <div className="panel">
          <div className="panel-header">
            <h3 className="panel-title">Temperature vs Time (°C)</h3>
            <span className="badge badge-cyan">{tempStats.latest} °C</span>
          </div>
          <div className="panel-body">
            <div className="four-col" style={{ marginBottom: '0.85rem' }}>
              <div className="metric-box">
                <div className="metric-label">Latest</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--cyan)' }}>{tempStats.latest}°C</div>
              </div>
              <div className="metric-box">
                <div className="metric-label">Min</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{tempStats.min}°C</div>
              </div>
              <div className="metric-box">
                <div className="metric-label">Max</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{tempStats.max}°C</div>
              </div>
              <div className="metric-box">
                <div className="metric-label">Average</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{tempStats.avg}°C</div>
              </div>
            </div>

            <div style={{ width: '100%', height: 220 }}>
              <ResponsiveContainer>
                <AreaChart data={sensorHistory} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                  <defs>
                    <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                  <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 11 }} />
                  <YAxis domain={[10, 45]} stroke="#64748b" tick={{ fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      border: '1px solid rgba(34,211,238,0.4)',
                      borderRadius: '8px',
                      color: '#f1f5f9',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="temp"
                    name="Temperature (°C)"
                    stroke="#22d3ee"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#tempGrad)"
                    isAnimationActive={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Humidity vs Time */}
        <div className="panel">
          <div className="panel-header">
            <h3 className="panel-title">Humidity vs Time (%)</h3>
            <span className="badge badge-cyan">{humStats.latest} %</span>
          </div>
          <div className="panel-body">
            <div className="four-col" style={{ marginBottom: '0.85rem' }}>
              <div className="metric-box">
                <div className="metric-label">Latest</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#60a5fa' }}>{humStats.latest}%</div>
              </div>
              <div className="metric-box">
                <div className="metric-label">Min</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{humStats.min}%</div>
              </div>
              <div className="metric-box">
                <div className="metric-label">Max</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{humStats.max}%</div>
              </div>
              <div className="metric-box">
                <div className="metric-label">Average</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{humStats.avg}%</div>
              </div>
            </div>

            <div style={{ width: '100%', height: 220 }}>
              <ResponsiveContainer>
                <AreaChart data={sensorHistory} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                  <defs>
                    <linearGradient id="humGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                  <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 11 }} />
                  <YAxis domain={[15, 95]} stroke="#64748b" tick={{ fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      border: '1px solid rgba(59,130,246,0.4)',
                      borderRadius: '8px',
                      color: '#f1f5f9',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="humidity"
                    name="Humidity (%)"
                    stroke="#3b82f6"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#humGrad)"
                    isAnimationActive={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Soil Moisture vs Time (Irrigation Trend) */}
      <div className="panel">
        <div className="panel-header">
          <h3 className="panel-title">Soil Moisture vs Time (%) — Irrigation Decision Trend</h3>
          <span className="badge badge-emerald">{soilStats.latest} %</span>
        </div>
        <div className="panel-body">
          <div className="four-col" style={{ marginBottom: '0.85rem' }}>
            <div className="metric-box">
              <div className="metric-label">Latest</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#34d399' }}>{soilStats.latest}%</div>
            </div>
            <div className="metric-box">
              <div className="metric-label">Min</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{soilStats.min}%</div>
            </div>
            <div className="metric-box">
              <div className="metric-label">Max</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{soilStats.max}%</div>
            </div>
            <div className="metric-box">
              <div className="metric-label">Average</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{soilStats.avg}%</div>
            </div>
          </div>

          <div style={{ width: '100%', height: 210 }}>
            <ResponsiveContainer>
              <AreaChart data={sensorHistory} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="soilGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 100]} stroke="#64748b" tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: '1px solid rgba(16,185,129,0.4)',
                    borderRadius: '8px',
                    color: '#f1f5f9',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="soilMoisture"
                  name="Soil Moisture (%)"
                  stroke="#10b981"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#soilGrad)"
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
