import React, { useState } from 'react';
import { Settings, ShieldAlert, KeyRound, Server, Smartphone } from 'lucide-react';
import { useLab } from '../context/LabContext';

export default function SettingsView() {
  const {
    cloudMode,
    setCloudMode,
    tsChannelId,
    setTsChannelId,
    tsWriteApiKey,
    setTsWriteApiKey,
    sampleIntervalMs,
    setSampleIntervalMs,
    blynkConfig,
    setBlynkConfig,
  } = useLab();

  const [showKey, setShowKey] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="two-col">
        {/* ThingSpeak Settings */}
        <div className="panel">
          <div className="panel-header">
            <h2 className="panel-title">
              <Settings size={17} color="#22d3ee" />
              <span>ThingSpeak Cloud Integration Settings</span>
            </h2>
            <span className="badge badge-cyan">{cloudMode.toUpperCase()}</span>
          </div>

          <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div>
              <label htmlFor="cloud-mode-sel" style={{ display: 'block', fontSize: '0.76rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>
                Cloud Connection Mode
              </label>
              <select
                id="cloud-mode-sel"
                className="lab-select"
                value={cloudMode}
                onChange={(e) => setCloudMode(e.target.value)}
              >
                <option value="simulation">Simulation Mode (Default — No API Key Required)</option>
                <option value="direct">Real ThingSpeak API (Direct Browser Request)</option>
                <option value="proxy">Real ThingSpeak API (Safe Local Backend Proxy)</option>
              </select>
            </div>

            <div>
              <label htmlFor="ts-channel-input" style={{ display: 'block', fontSize: '0.76rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>
                ThingSpeak Channel ID
              </label>
              <input
                id="ts-channel-input"
                className="lab-input"
                placeholder="e.g. 2480192"
                value={tsChannelId}
                onChange={(e) => setTsChannelId(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="ts-key-input" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>
                <span>ThingSpeak Write API Key (Stored in memory only)</span>
                <button
                  type="button"
                  onClick={() => setShowKey((s) => !s)}
                  style={{ background: 'none', border: 'none', color: 'var(--cyan)', cursor: 'pointer', fontSize: '0.72rem' }}
                >
                  {showKey ? 'Hide Key' : 'Show Key'}
                </button>
              </label>
              <input
                id="ts-key-input"
                className="lab-input"
                type={showKey ? 'text' : 'password'}
                placeholder="Enter Write API Key (only for Direct mode)"
                value={tsWriteApiKey}
                onChange={(e) => setTsWriteApiKey(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="interval-sel" style={{ display: 'block', fontSize: '0.76rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>
                Experiment Sampling Interval
              </label>
              <select
                id="interval-sel"
                className="lab-select"
                value={sampleIntervalMs}
                onChange={(e) => setSampleIntervalMs(Number(e.target.value))}
              >
                <option value={2000}>Every 2 seconds (Recommended for Simulation)</option>
                <option value={5000}>Every 5 seconds</option>
                <option value={16000}>Every 16 seconds (Required for Free Real ThingSpeak)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Blynk Mobile App Configuration */}
        <div className="panel">
          <div className="panel-header">
            <h2 className="panel-title">
              <Smartphone size={17} color="#f59e0b" />
              <span>Blynk IoT Light Control Settings</span>
            </h2>
          </div>
          <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div>
              <label htmlFor="blynk-tpl" style={{ display: 'block', fontSize: '0.76rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>
                Blynk Template Name
              </label>
              <input
                id="blynk-tpl"
                className="lab-input"
                value={blynkConfig.templateName}
                onChange={(e) => setBlynkConfig((b) => ({ ...b, templateName: e.target.value }))}
              />
            </div>

            <div>
              <label htmlFor="blynk-ds" style={{ display: 'block', fontSize: '0.76rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>
                Digital Datastream / Pin Mapping
              </label>
              <input
                id="blynk-ds"
                className="lab-input"
                value={blynkConfig.datastream}
                onChange={(e) => setBlynkConfig((b) => ({ ...b, datastream: e.target.value }))}
              />
            </div>

            <div>
              <label htmlFor="blynk-tok" style={{ display: 'block', fontSize: '0.76rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>
                Blynk Auth Token (Demo / Student Device Token)
              </label>
              <input
                id="blynk-tok"
                className="lab-input"
                value={blynkConfig.authToken}
                onChange={(e) => setBlynkConfig((b) => ({ ...b, authToken: e.target.value }))}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Security Architecture & Proxy Explanation */}
      <div className="panel">
        <div className="panel-header">
          <h3 className="panel-title">
            <ShieldAlert size={17} color="#fbbf24" />
            <span>Security Note: Why Frontend API Keys Have Limitations &amp; How to Use the Safe Backend Proxy</span>
          </h3>
        </div>
        <div className="panel-body two-col">
          <div className="metric-box">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#fbbf24', fontWeight: 700, marginBottom: '0.35rem' }}>
              <KeyRound size={15} />
              <span>Frontend Limitation (Never Hardcode Keys!)</span>
            </div>
            <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              Anything bundled in React frontend code or stored in browser memory is visible in DevTools Network requests. Therefore, this lab <strong>never hardcodes real API keys</strong>. Direct mode keeps your key strictly in temporary React memory, and free ThingSpeak channels enforce a 15-second minimum rate limit.
            </p>
          </div>

          <div className="metric-box">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#34d399', fontWeight: 700, marginBottom: '0.35rem' }}>
              <Server size={15} />
              <span>Safe Backend Proxy Option (Included!)</span>
            </div>
            <p style={{ margin: '0 0 0.4rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              A lightweight Node.js proxy is included at <code>server/proxy.js</code>. Copy <code>.env.example</code> to <code>.env</code>, put your <code>THINGSPEAK_WRITE_API_KEY</code> inside <code>.env</code> (which is git-ignored), run <code>npm run proxy</code>, and choose <strong>Safe Local Backend Proxy</strong> above.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
