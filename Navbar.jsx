import React from 'react';
import {
  Cpu,
  Cable,
  Activity,
  Cloud,
  ClipboardList,
  BookOpen,
  FileText,
  Settings,
  Wifi,
  Lightbulb,
  Sprout,
} from 'lucide-react';
import { useLab } from '../context/LabContext';

const NAV_ITEMS = [
  { id: 'lab', label: 'Virtual Lab', icon: Cpu },
  { id: 'circuit', label: 'Circuit', icon: Cable },
  { id: 'monitor', label: 'Sensor Monitor', icon: Activity },
  { id: 'cloud', label: 'Cloud Dashboard', icon: Cloud },
  { id: 'guide', label: 'Experiment Guide', icon: ClipboardList },
  { id: 'learn', label: 'Learn', icon: BookOpen },
  { id: 'report', label: 'Report', icon: FileText },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Navbar() {
  const {
    activeTab,
    setActiveTab,
    experimentStatus,
    wifiStatus,
    lightOn,
    currentTemp,
    currentHumidity,
    currentSoilMoisture,
    isSoilDry,
    completedCount,
  } = useLab();

  const statusClass =
    experimentStatus === 'running'
      ? 'is-running'
      : experimentStatus === 'stopped'
      ? 'is-stopped'
      : '';

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="brand">
          <div className="brand-icon">
            <Cpu size={20} />
          </div>
          <div>
            <h1 className="brand-title">Virtual IoT Engineering Lab</h1>
            <div className="brand-subtitle">
              SOIL MOISTURE (ARDUINO+ESP-01) &bull; LIGHT CONTROL (ESP8266+BLYNK) &bull; CLIMATE (ESP32+DHT11)
            </div>
          </div>
        </div>

        <div className="status-strip">
          <span className={`status-pill ${statusClass}`}>
            <span className={`led-dot ${experimentStatus === 'running' ? 'pulse' : ''}`} />
            LAB: {experimentStatus.toUpperCase()}
          </span>

          <span className={`status-pill ${wifiStatus === 'connected' ? 'is-cyan' : 'is-stopped'}`}>
            <Wifi size={13} />
            Wi-Fi: {wifiStatus.toUpperCase()}
          </span>

          <span className={`status-pill ${isSoilDry ? 'is-stopped' : 'is-running'}`}>
            <Sprout size={13} />
            SOIL: {Math.round(currentSoilMoisture)}% ({isSoilDry ? 'DRY' : 'OK'})
          </span>

          <span className={`status-pill ${lightOn ? 'is-amber' : ''}`}>
            <Lightbulb size={13} />
            LOAD: {lightOn ? 'ON' : 'OFF'}
          </span>

          <span className="status-pill is-cyan">
            {currentTemp.toFixed(1)}°C / {Math.round(currentHumidity)}%
          </span>

          <span className="status-pill" title="Experiment Guide Progress">
            Steps: {completedCount}/10
          </span>
        </div>
      </div>

      <nav className="nav-bar" aria-label="Lab Sections">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              className={`nav-btn ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <Icon size={15} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}
