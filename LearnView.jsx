import React, { useState } from 'react';
import { BookOpen, ArrowRight, Cpu, Wifi, Cloud, Smartphone, Lightbulb, Thermometer } from 'lucide-react';
import { LEARN_TOPICS } from '../data/labData';

export default function LearnView() {
  const [flowMode, setFlowMode] = useState('telemetry'); // 'telemetry' | 'control'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Interactive Data Flow Diagram */}
      <div className="panel">
        <div className="panel-header">
          <h2 className="panel-title">
            <BookOpen size={18} color="#22d3ee" />
            <span>How IoT Works: Sensor-to-Cloud &amp; Mobile-to-Relay Flow</span>
          </h2>
          <div style={{ display: 'flex', gap: '0.45rem' }}>
            <button
              type="button"
              className={`btn btn-sm ${flowMode === 'telemetry' ? 'btn-cyan' : ''}`}
              onClick={() => setFlowMode('telemetry')}
            >
              Sensor → Cloud Flow
            </button>
            <button
              type="button"
              className={`btn btn-sm ${flowMode === 'control' ? 'btn-cyan' : ''}`}
              onClick={() => setFlowMode('control')}
            >
              Mobile App → Light Flow
            </button>
          </div>
        </div>

        <div className="panel-body">
          {flowMode === 'telemetry' ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
              {[
                { icon: Thermometer, title: '1. DHT11 Sensor', desc: 'Measures air temp (°C) & humidity (%)' },
                { icon: Cpu, title: '2. ESP32 GPIO 15', desc: 'Reads 1-Wire digital pulses & formats JSON/HTTP' },
                { icon: Wifi, title: '3. Wi-Fi Router', desc: 'Carries data packets over 2.4 GHz wireless LAN' },
                { icon: Cloud, title: '4. ThingSpeak Cloud', desc: 'Stores Field 1 & Field 2 and plots live charts' },
              ].map((step, i, arr) => {
                const Icon = step.icon;
                return (
                  <React.Fragment key={step.title}>
                    <div className="metric-box" style={{ flex: '1 1 180px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--cyan)', fontWeight: 700 }}>
                        <Icon size={16} />
                        <span>{step.title}</span>
                      </div>
                      <p style={{ margin: '0.35rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        {step.desc}
                      </p>
                    </div>
                    {i < arr.length - 1 && <ArrowRight size={18} color="#22d3ee" />}
                  </React.Fragment>
                );
              })}
            </div>
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
              {[
                { icon: Smartphone, title: '1. Blynk iOS App', desc: 'User taps Button Widget (V0 / Pin D1 Switch)' },
                { icon: Cloud, title: '2. Blynk Cloud', desc: 'Authenticates Auth Token & routes command globally' },
                { icon: Cpu, title: '3. ESP8266 NodeMCU', desc: 'Receives V0 = 1/0 over Wi-Fi & sets Pin D1 HIGH/LOW' },
                { icon: Lightbulb, title: '4. 5V Relay & 220Ω LED', desc: 'LED glows for demo; Relay switches physical AC lamp' },
              ].map((step, i, arr) => {
                const Icon = step.icon;
                return (
                  <React.Fragment key={step.title}>
                    <div className="metric-box" style={{ flex: '1 1 180px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--amber)', fontWeight: 700 }}>
                        <Icon size={16} />
                        <span>{step.title}</span>
                      </div>
                      <p style={{ margin: '0.35rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        {step.desc}
                      </p>
                    </div>
                    {i < arr.length - 1 && <ArrowRight size={18} color="#f59e0b" />}
                  </React.Fragment>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Beginner-Friendly Concept Cards */}
      <div className="two-col">
        {LEARN_TOPICS.map((topic) => (
          <div key={topic.id} className="panel">
            <div className="panel-header">
              <h3 className="panel-title">{topic.title}</h3>
              <span className="badge badge-cyan">{topic.badge}</span>
            </div>
            <div className="panel-body">
              <p style={{ margin: '0 0 0.65rem', color: 'var(--text-primary)', fontSize: '0.88rem' }}>
                {topic.summary}
              </p>
              <div
                style={{
                  padding: '0.6rem 0.75rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'rgba(34, 211, 238, 0.06)',
                  border: '1px solid var(--border-subtle)',
                  fontSize: '0.8rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--cyan)' }}>Simple Example: </strong>
                {topic.example}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
