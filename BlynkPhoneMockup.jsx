import React from 'react';
import { Smartphone, Power, Wifi, ShieldCheck } from 'lucide-react';
import { useLab } from '../context/LabContext';

export default function BlynkPhoneMockup() {
  const { lightOn, toggleLight, blynkConfig, wifiStatus, placedComponents } = useLab();

  const canOperate = wifiStatus === 'connected' && placedComponents.esp8266;

  return (
    <div className="panel">
      <div className="panel-header">
        <h3 className="panel-title">
          <Smartphone size={16} color="#22d3ee" />
          <span>Blynk IoT Mobile App (iOS)</span>
        </h3>
        <span className={`badge ${canOperate ? 'badge-emerald' : 'badge-rose'}`}>
          {canOperate ? 'ONLINE' : 'OFFLINE'}
        </span>
      </div>

      <div className="panel-body">
        <div
          style={{
            maxWidth: '250px',
            margin: '0 auto',
            background: '#050914',
            border: '2px solid #233354',
            borderRadius: '26px',
            padding: '0.85rem',
            boxShadow: '0 14px 32px rgba(0,0,0,0.65)',
          }}
        >
          {/* iOS Notch & Status */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '0.68rem',
              color: '#94a3b8',
              marginBottom: '0.75rem',
              fontFamily: 'var(--font-mono)',
            }}
          >
            <span>9:41</span>
            <span
              style={{
                width: '62px',
                height: '12px',
                background: '#0f172a',
                borderRadius: '999px',
              }}
            />
            <Wifi size={12} color={wifiStatus === 'connected' ? '#22d3ee' : '#f43f5e'} />
          </div>

          <div
            style={{
              textAlign: 'center',
              marginBottom: '0.75rem',
            }}
          >
            <div style={{ fontSize: '0.72rem', color: '#22d3ee', fontWeight: 700 }}>
              BLYNK.IOT DASHBOARD
            </div>
            <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#f1f5f9' }}>
              {blynkConfig.templateName}
            </div>
            <div
              style={{
                fontSize: '0.68rem',
                color: '#64748b',
                fontFamily: 'var(--font-mono)',
                marginTop: '0.2rem',
              }}
            >
              Datastream: {blynkConfig.datastream}
            </div>
          </div>

          {/* Switch Widget */}
          <button
            type="button"
            onClick={() => toggleLight('Blynk iOS App')}
            style={{
              width: '100%',
              padding: '1.1rem 0.75rem',
              borderRadius: '16px',
              border: `2px solid ${lightOn ? '#facc15' : '#334155'}`,
              background: lightOn
                ? 'radial-gradient(circle, rgba(250,204,21,0.22), rgba(15,23,42,0.95))'
                : 'rgba(15, 23, 42, 0.9)',
              color: lightOn ? '#fde047' : '#94a3b8',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.45rem',
              transition: 'all 0.2s ease',
              boxShadow: lightOn ? '0 0 24px rgba(250, 204, 21, 0.25)' : 'none',
            }}
          >
            <Power size={30} />
            <span style={{ fontSize: '0.95rem', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
              LIGHT: {lightOn ? 'ON' : 'OFF'}
            </span>
            <span style={{ fontSize: '0.68rem', color: '#cbd5e1' }}>
              Mode: Switch &bull; Tap to Toggle
            </span>
          </button>

          <div
            style={{
              marginTop: '0.75rem',
              padding: '0.45rem 0.6rem',
              borderRadius: '8px',
              background: 'rgba(22, 34, 59, 0.55)',
              fontSize: '0.68rem',
              color: '#94a3b8',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontFamily: 'var(--font-mono)',
            }}
          >
            <ShieldCheck size={12} color="#10b981" />
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              Token: {blynkConfig.authToken.slice(0, 12)}...
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
