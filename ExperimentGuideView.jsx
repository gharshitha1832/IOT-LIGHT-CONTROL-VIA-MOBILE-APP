import React from 'react';
import { ClipboardList, CheckSquare, Square, Smartphone } from 'lucide-react';
import { useLab } from '../context/LabContext';
import { EXPERIMENT_STEPS, BLYNK_SETUP_STEPS } from '../data/labData';

export default function ExperimentGuideView() {
  const { completedSteps, toggleManualStep, completedCount, setActiveTab } = useLab();
  const progressPct = Math.round((completedCount / EXPERIMENT_STEPS.length) * 100);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="panel">
        <div className="panel-header">
          <h2 className="panel-title">
            <ClipboardList size={18} color="#22d3ee" />
            <span>Experiment Guide: IoT-Based Temperature and Humidity Monitoring &amp; Light Control System</span>
          </h2>
          <span className="badge badge-cyan">{progressPct}% Complete</span>
        </div>

        <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="metric-box">
            <div className="metric-label">Objective</div>
            <p style={{ margin: '0.35rem 0 0', color: 'var(--text-primary)' }}>
              To monitor environmental temperature and humidity using the DHT11 sensor and ESP32 and transmit readings to a cloud platform (ThingSpeak), while demonstrating bidirectional wireless light control (220Ω LED Demo &amp; 5V Relay) via ESP8266 NodeMCU and the Blynk IoT mobile app.
            </p>
          </div>

          {/* Progress Bar */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '0.35rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Laboratory Progress Indicator</span>
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--cyan)' }}>
                {completedCount} / {EXPERIMENT_STEPS.length} Steps Completed
              </span>
            </div>
            <div style={{ width: '100%', height: '10px', borderRadius: '999px', background: '#070d1a', border: '1px solid var(--border-subtle)', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${progressPct}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #22d3ee, #10b981)',
                  transition: 'width 0.3s ease',
                }}
              />
            </div>
          </div>

          {/* 10 Experiment Steps */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            {EXPERIMENT_STEPS.map((step) => {
              const done = Boolean(completedSteps[step.id]);
              return (
                <div
                  key={step.id}
                  onClick={() => toggleManualStep(step.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.75rem',
                    padding: '0.75rem 0.9rem',
                    borderRadius: 'var(--radius-md)',
                    background: done ? 'rgba(16, 185, 129, 0.08)' : 'rgba(22, 34, 59, 0.5)',
                    border: `1px solid ${done ? 'rgba(16, 185, 129, 0.35)' : 'var(--border-subtle)'}`,
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ marginTop: '2px', color: done ? '#34d399' : '#64748b' }}>
                    {done ? <CheckSquare size={18} /> : <Square size={18} />}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, color: done ? '#6ee7b7' : 'var(--text-primary)' }}>
                      {step.id}. {step.title}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                      {step.detail}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-cyan" onClick={() => setActiveTab('lab')}>
              Open Virtual Lab
            </button>
            <button type="button" className="btn" onClick={() => setActiveTab('report')}>
              View Lab Report
            </button>
          </div>
        </div>
      </div>

      {/* Blynk IoT Mobile App Physical Setup Reference */}
      <div className="panel">
        <div className="panel-header">
          <h3 className="panel-title">
            <Smartphone size={16} color="#f59e0b" />
            <span>Physical Hardware &amp; Blynk IoT App Setup Checklist (ESP8266 + Relay/LED)</span>
          </h3>
          <span className="badge badge-amber">DIFFICULTY: MEDIUM &bull; EST: 3–4 HRS</span>
        </div>
        <div className="panel-body">
          <ol style={{ margin: 0, paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--text-secondary)' }}>
            {BLYNK_SETUP_STEPS.map((txt, idx) => (
              <li key={idx} style={{ lineHeight: 1.5 }}>{txt}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
