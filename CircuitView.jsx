import React, { useState } from 'react';
import { Cable, CheckCircle2, AlertTriangle, Code2, Copy } from 'lucide-react';
import { useLab } from '../context/LabContext';
import { WIRING_CONNECTIONS, COMPONENTS_CATALOG, ARDUINO_SOIL_CODE } from '../data/labData';
import HardwareSVG from './HardwareSVG';

export default function CircuitView() {
  const { placedComponents, toggleComponent, verifyWiring, wiringVerified } = useLab();
  const [copied, setCopied] = useState(false);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(ARDUINO_SOIL_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="panel">
        <div className="panel-header">
          <h2 className="panel-title">
            <Cable size={18} color="#22d3ee" />
            <span>Interactive Circuit Schematic &amp; Pinout Verification</span>
          </h2>
          <button type="button" className="btn btn-cyan btn-sm" onClick={verifyWiring}>
            <CheckCircle2 size={14} />
            <span>Verify All Connections</span>
          </button>
        </div>

        <div className="panel-body">
          <div className="workspace-canvas" style={{ marginBottom: '1rem' }}>
            <HardwareSVG moduleFilter="all" />
          </div>

          {wiringVerified && (
            <div
              style={{
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-md)',
                marginBottom: '1rem',
                background: wiringVerified.ok ? 'rgba(16,185,129,0.12)' : 'rgba(244,63,94,0.12)',
                border: `1px solid ${wiringVerified.ok ? 'rgba(16,185,129,0.4)' : 'rgba(244,63,94,0.4)'}`,
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
              }}
            >
              {wiringVerified.ok ? (
                <CheckCircle2 size={18} color="#34d399" />
              ) : (
                <AlertTriangle size={18} color="#fb7185" />
              )}
              <span style={{ fontSize: '0.84rem' }}>
                {wiringVerified.ok
                  ? `All ${WIRING_CONNECTIONS.length} circuit paths verified at ${wiringVerified.checkedAt}. Ready to run!`
                  : `Missing components for: ${wiringVerified.missing.map((m) => m.connection).join('; ')}`}
              </span>
            </div>
          )}

          <div style={{ overflowX: 'auto' }}>
            <table className="lab-table">
              <thead>
                <tr>
                  <th>Module</th>
                  <th>Source Pin</th>
                  <th>Target Pin</th>
                  <th>Wire Color / Signal</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {WIRING_CONNECTIONS.map((w) => {
                  const ok = w.requiredComponents.every((c) => placedComponents[c]);
                  return (
                    <tr key={w.id}>
                      <td>
                        <span className="badge badge-cyan">{w.circuit}</span>
                      </td>
                      <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{w.from}</td>
                      <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{w.to}</td>
                      <td>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                          <span
                            style={{
                              width: '12px',
                              height: '12px',
                              borderRadius: '3px',
                              background: w.color,
                              display: 'inline-block',
                            }}
                          />
                          {w.signal}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${ok ? 'badge-emerald' : 'badge-rose'}`}>
                          {ok ? 'Connected' : 'Incomplete'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Arduino Uno + ESP-01 AT Command Source Code */}
      <div className="panel">
        <div className="panel-header">
          <h3 className="panel-title">
            <Code2 size={16} color="#10b981" />
            <span>Arduino Uno R3 + ESP8266 ESP-01 Soil Moisture Code (ThingSpeak + Alert LEDs)</span>
          </h3>
          <button type="button" className="btn btn-sm btn-cyan" onClick={handleCopyCode}>
            <Copy size={13} />
            <span>{copied ? 'Copied!' : 'Copy Code'}</span>
          </button>
        </div>
        <div className="panel-body">
          <pre
            style={{
              margin: 0,
              padding: '0.85rem 1rem',
              background: '#04070e',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-subtle)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              color: '#cbd5e1',
              overflowX: 'auto',
              lineHeight: 1.5,
            }}
          >
            {ARDUINO_SOIL_CODE}
          </pre>
        </div>
      </div>

      {/* Quick Component Toggle Grid */}
      <div className="panel">
        <div className="panel-header">
          <h3 className="panel-title">Hardware Presence Checklist</h3>
        </div>
        <div className="panel-body">
          <div className="four-col">
            {COMPONENTS_CATALOG.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`btn ${placedComponents[c.id] ? 'btn-cyan' : ''}`}
                onClick={() => toggleComponent(c.id)}
                style={{ justifyContent: 'space-between' }}
              >
                <span>{c.shortName}</span>
                <span style={{ fontSize: '0.7rem' }}>
                  {placedComponents[c.id] ? 'ON BENCH' : 'OFF'}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
