import React, { useEffect, useRef, useState } from 'react';
import { Terminal, Trash2, ArrowDownToLine } from 'lucide-react';
import { useLab } from '../context/LabContext';

export default function SerialMonitorPanel({ compact = false }) {
  const { serialLogs, clearLogs, experimentStatus } = useLab();
  const [autoScroll, setAutoScroll] = useState(true);
  const [baudRate, setBaudRate] = useState('115200');
  const terminalRef = useRef(null);

  useEffect(() => {
    if (autoScroll && terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [serialLogs, autoScroll]);

  return (
    <div className="panel">
      <div className="panel-header">
        <h3 className="panel-title">
          <Terminal size={16} color="#22d3ee" />
          <span>ESP32 / ESP8266 Serial Monitor (Arduino IDE)</span>
        </h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
          <select
            className="lab-select"
            style={{ width: 'auto', padding: '0.25rem 0.5rem', fontSize: '0.74rem' }}
            value={baudRate}
            onChange={(e) => setBaudRate(e.target.value)}
            aria-label="Baud Rate"
          >
            <option value="9600">9600 baud</option>
            <option value="115200">115200 baud</option>
          </select>

          <button
            type="button"
            className={`btn btn-sm ${autoScroll ? 'btn-cyan' : ''}`}
            onClick={() => setAutoScroll((v) => !v)}
            title="Toggle Auto-Scroll"
          >
            <ArrowDownToLine size={13} />
            <span>{autoScroll ? 'Autoscroll ON' : 'Paused'}</span>
          </button>

          <button
            type="button"
            className="btn btn-sm"
            onClick={clearLogs}
            title="Clear Serial Monitor"
          >
            <Trash2 size={13} />
            <span>Clear</span>
          </button>
        </div>
      </div>

      <div className="panel-body" style={{ padding: '0.75rem' }}>
        <div
          ref={terminalRef}
          className="serial-terminal"
          style={{ height: compact ? '210px' : '270px' }}
        >
          {serialLogs.length === 0 ? (
            <div style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>
              Serial buffer empty. Start the experiment or toggle Blynk light switch...
            </div>
          ) : (
            serialLogs.map((entry) => (
              <div key={entry.id} className="serial-line">
                <span className="serial-time">[{entry.time}]</span>
                <span className={`serial-msg ${entry.level}`}>{entry.text}</span>
              </div>
            ))
          )}
        </div>
        <div
          style={{
            marginTop: '0.45rem',
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.72rem',
            color: 'var(--text-muted)',
            fontFamily: 'var(--font-mono)',
          }}
        >
          <span>COM3 &bull; {baudRate} baud &bull; NL &amp; CR</span>
          <span>Status: {experimentStatus.toUpperCase()}</span>
        </div>
      </div>
    </div>
  );
}
