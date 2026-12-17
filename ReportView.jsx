import React, { useState } from 'react';
import { FileText, Download, Printer } from 'lucide-react';
import { useLab } from '../context/LabContext';
import { COMPONENTS_CATALOG, EXPERIMENT_STEPS } from '../data/labData';

export default function ReportView() {
  const { sensorHistory, currentTemp, currentHumidity, currentSoilMoisture, isSoilDry, lightOn, wifiSsid } = useLab();
  const [studentName, setStudentName] = useState('IoT Engineering Student');
  const [rollNumber, setRollNumber] = useState('LAB-IOT-01');

  const downloadFile = (filename, content, mime) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportMarkdown = () => {
    const rows = sensorHistory
      .map(
        (r, i) =>
          `| ${i + 1} | ${r.time} | ${r.temp.toFixed(1)} °C | ${r.humidity.toFixed(1)}% | ${(r.soilMoisture ?? 42).toFixed(1)}% | ${r.lightOn ? 'ON' : 'OFF'} |`
      )
      .join('\n');

    const md = `# IoT Laboratory Experiment Report
**Student:** ${studentName} (${rollNumber})
**Date:** ${new Date().toLocaleDateString()}

## 1. Experiment Title
IoT Smart Soil Moisture Monitor (Arduino Uno R3 + ESP8266 ESP-01 + ThingSpeak), Light Control via Mobile App (ESP8266 NodeMCU + Blynk + Relay/LED), & Climate Monitoring (ESP32 + DHT11)

## 2. Aim
To monitor soil moisture and environmental temperature/humidity in real time on ThingSpeak (with Red/Green LED + Buzzer irrigation alerts) and control a physical load wirelessly via the Blynk mobile app.

## 3. Components Required
${COMPONENTS_CATALOG.map((c) => `- ${c.name} (${c.voltage})`).join('\n')}

## 4. Theory
Arduino Uno R3 reads the analog Soil Moisture Sensor (A0) and sends AT commands through a 5V↔3.3V Logic Level Converter to an ESP8266 ESP-01 Wi-Fi module (${wifiSsid}) to update ThingSpeak, triggering Red/Green alert LEDs for irrigation decisions. ESP32 reads DHT11 on GPIO 15, while ESP8266 NodeMCU handles bidirectional Blynk V0/D1 switching of the 220Ω LED and 5V Relay.

## 5. Procedure
${EXPERIMENT_STEPS.map((s) => `${s.id}. ${s.title} — ${s.detail}`).join('\n')}

## 6. Observations Table
| S.No | Timestamp | Temperature | Humidity | Soil Moisture | Light / Relay State |
|---:|---|---:|---:|---:|---|
${rows || '| 1 | -- | -- | -- | -- | -- |'}

## 7. Result
Latest Temperature: ${currentTemp.toFixed(1)} °C, Humidity: ${currentHumidity.toFixed(1)}%, Soil Moisture: ${currentSoilMoisture.toFixed(1)}% (${isSoilDry ? 'DRY ALERT' : 'OPTIMAL'}), Load State: ${lightOn ? 'ON' : 'OFF'}.

## 8. Applications
Smart agriculture & automated irrigation, smart home lighting, greenhouse monitoring, and remote energy management.

## 9. Conclusion
The experiment verified real-time soil moisture sensing, AT-command Wi-Fi uploads, DHT11 cloud graphing, and wireless Blynk load switching.
`;
    downloadFile('IoT_Virtual_Lab_Report.md', md, 'text/markdown;charset=utf-8');
  };

  const handleExportCsv = () => {
    const header = 'Index,Timestamp,Temperature_C,Humidity_Percent,Soil_Moisture_Percent,Light_Relay_State\n';
    const body = sensorHistory
      .map(
        (r, i) =>
          `${i + 1},${r.time},${r.temp.toFixed(1)},${r.humidity.toFixed(1)},${(r.soilMoisture ?? 42).toFixed(1)},${
            r.lightOn ? 'ON' : 'OFF'
          }`
      )
      .join('\n');
    downloadFile('IoT_Observations.csv', header + body, 'text/csv;charset=utf-8');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="panel no-print">
        <div className="panel-header">
          <h2 className="panel-title">
            <FileText size={18} color="#22d3ee" />
            <span>Experiment Report Generator &amp; Exporter</span>
          </h2>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-cyan btn-sm" onClick={handleExportMarkdown}>
              <Download size={14} /> Export Report (.md)
            </button>
            <button type="button" className="btn btn-sm" onClick={handleExportCsv}>
              <Download size={14} /> Export Observations (.csv)
            </button>
            <button type="button" className="btn btn-sm" onClick={() => window.print()}>
              <Printer size={14} /> Print / Save PDF
            </button>
          </div>
        </div>
        <div className="panel-body two-col">
          <div>
            <label htmlFor="rep-name" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Student Name</label>
            <input id="rep-name" className="lab-input" value={studentName} onChange={(e) => setStudentName(e.target.value)} />
          </div>
          <div>
            <label htmlFor="rep-roll" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Roll / Lab ID</label>
            <input id="rep-roll" className="lab-input" value={rollNumber} onChange={(e) => setRollNumber(e.target.value)} />
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1.5rem' }}>
          <div style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.75rem' }}>
            <h1 style={{ margin: 0, fontSize: '1.25rem', color: 'var(--cyan)' }}>
              IoT Smart Soil Moisture Monitor, Mobile Light Control &amp; Climate Telemetry
            </h1>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.3rem', fontFamily: 'var(--font-mono)' }}>
              Student: {studentName} &bull; ID: {rollNumber} &bull; Date: {new Date().toLocaleDateString()}
            </div>
          </div>

          <section>
            <h3 style={{ margin: '0 0 0.35rem', color: 'var(--cyan)' }}>1. Aim</h3>
            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
              To monitor soil moisture (Arduino Uno R3 + Soil Sensor + ESP-01 via AT commands) and temperature/humidity (ESP32 + DHT11) on ThingSpeak with dry-soil Red/Green LED alerts, and wirelessly control a 5V Relay and 220Ω LED via the Blynk IoT mobile app.
            </p>
          </section>

          <section>
            <h3 style={{ margin: '0 0 0.35rem', color: 'var(--cyan)' }}>2. Components Required</h3>
            <ul style={{ margin: 0, paddingLeft: '1.25rem', color: 'var(--text-secondary)' }}>
              {COMPONENTS_CATALOG.map((c) => (
                <li key={c.id}>
                  <strong>{c.name}</strong> — {c.voltage}
                </li>
              ))}
              <li>iOS / Android Smartphone with Blynk IoT App</li>
            </ul>
          </section>

          <section>
            <h3 style={{ margin: '0 0 0.35rem', color: 'var(--cyan)' }}>3. Theory</h3>
            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
              The Arduino Uno reads volumetric soil moisture on analog pin A0 and triggers a Red LED (+220Ω) when moisture drops below the irrigation threshold, or a Green LED (+220Ω) when optimal, transmitting data via AT commands through a 5V↔3.3V Logic Level Converter to ESP-01. Meanwhile, ESP32 reads DHT11 on GPIO 15 and ESP8266 NodeMCU handles Blynk V0/D1 relay switching.
            </p>
          </section>

          <section>
            <h3 style={{ margin: '0 0 0.5rem', color: 'var(--cyan)' }}>4. System Block Diagram</h3>
            <div style={{ background: '#070d1a', border: '1px solid var(--border-subtle)', borderRadius: '10px', padding: '0.75rem', overflowX: 'auto' }}>
              <svg viewBox="0 0 820 215" style={{ width: '100%', minWidth: '620px', height: '195px' }}>
                <g fontFamily="monospace" fontSize="11" fontWeight="700" textAnchor="middle">
                  <rect x="15" y="14" width="150" height="44" rx="6" fill="#0f172a" stroke="#22d3ee" />
                  <text x="90" y="40" fill="#22d3ee">DHT11 Sensor</text>
                  <line x1="165" y1="36" x2="225" y2="36" stroke="#22d3ee" strokeWidth="2" />
                  <rect x="225" y="14" width="160" height="44" rx="6" fill="#0f172a" stroke="#3b82f6" />
                  <text x="305" y="40" fill="#93c5fd">ESP32 (GPIO 15)</text>
                  <line x1="385" y1="36" x2="455" y2="36" stroke="#3b82f6" strokeWidth="2" />
                  <rect x="455" y="14" width="150" height="44" rx="6" fill="#0f172a" stroke="#10b981" />
                  <text x="530" y="40" fill="#6ee7b7">Wi-Fi Router</text>
                  <line x1="605" y1="36" x2="660" y2="36" stroke="#10b981" strokeWidth="2" />
                  <rect x="660" y="14" width="145" height="44" rx="6" fill="#0f172a" stroke="#22d3ee" />
                  <text x="732" y="40" fill="#22d3ee">ThingSpeak</text>

                  <rect x="15" y="82" width="150" height="44" rx="6" fill="#0f172a" stroke="#f59e0b" />
                  <text x="90" y="108" fill="#fcd34d">Blynk iOS App</text>
                  <line x1="165" y1="104" x2="225" y2="104" stroke="#f59e0b" strokeWidth="2" />
                  <rect x="225" y="82" width="160" height="44" rx="6" fill="#0f172a" stroke="#a855f7" />
                  <text x="305" y="108" fill="#d8b4fe">Blynk Cloud</text>
                  <line x1="385" y1="104" x2="455" y2="104" stroke="#a855f7" strokeWidth="2" />
                  <rect x="455" y="82" width="150" height="44" rx="6" fill="#0f172a" stroke="#f59e0b" />
                  <text x="530" y="108" fill="#fcd34d">ESP8266 (Pin D1)</text>
                  <line x1="605" y1="104" x2="660" y2="104" stroke="#f59e0b" strokeWidth="2" />
                  <rect x="660" y="82" width="145" height="44" rx="6" fill="#0f172a" stroke="#eab308" />
                  <text x="732" y="108" fill="#fde047">5V Relay &amp; LED</text>

                  <rect x="15" y="150" width="150" height="44" rx="6" fill="#0f172a" stroke="#10b981" />
                  <text x="90" y="176" fill="#34d399">Soil Probe (A0)</text>
                  <line x1="165" y1="172" x2="225" y2="172" stroke="#10b981" strokeWidth="2" />
                  <rect x="225" y="150" width="160" height="44" rx="6" fill="#0f172a" stroke="#38bdf8" />
                  <text x="305" y="176" fill="#7dd3fc">Arduino Uno R3</text>
                  <line x1="385" y1="172" x2="455" y2="172" stroke="#a855f7" strokeWidth="2" />
                  <rect x="455" y="150" width="150" height="44" rx="6" fill="#0f172a" stroke="#a855f7" />
                  <text x="530" y="176" fill="#d8b4fe">Level Shifter</text>
                  <line x1="605" y1="172" x2="660" y2="172" stroke="#38bdf8" strokeWidth="2" />
                  <rect x="660" y="150" width="145" height="44" rx="6" fill="#0f172a" stroke="#38bdf8" />
                  <text x="732" y="176" fill="#7dd3fc">ESP-01 (AT)</text>
                </g>
              </svg>
            </div>
          </section>

          <section>
            <h3 style={{ margin: '0 0 0.35rem', color: 'var(--cyan)' }}>5. Procedure</h3>
            <ol style={{ margin: 0, paddingLeft: '1.25rem', color: 'var(--text-secondary)' }}>
              {EXPERIMENT_STEPS.map((s) => (
                <li key={s.id}>{s.title}</li>
              ))}
            </ol>
          </section>

          <section>
            <h3 style={{ margin: '0 0 0.45rem', color: 'var(--cyan)' }}>6. Observations Table</h3>
            <div style={{ overflowX: 'auto' }}>
              <table className="lab-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Timestamp</th>
                    <th>Temperature (°C)</th>
                    <th>Humidity (%)</th>
                    <th>Soil Moisture (%)</th>
                    <th>Light / Relay Load</th>
                  </tr>
                </thead>
                <tbody>
                  {sensorHistory.slice(-10).map((row, idx) => (
                    <tr key={`${row.time}-${idx}`}>
                      <td>{idx + 1}</td>
                      <td style={{ fontFamily: 'var(--font-mono)' }}>{row.time}</td>
                      <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--cyan)' }}>{row.temp.toFixed(1)} °C</td>
                      <td style={{ fontFamily: 'var(--font-mono)', color: '#60a5fa' }}>{row.humidity.toFixed(1)}%</td>
                      <td style={{ fontFamily: 'var(--font-mono)', color: '#34d399' }}>{(row.soilMoisture ?? 42).toFixed(1)}%</td>
                      <td>
                        <span className={`badge ${row.lightOn ? 'badge-amber' : 'badge-cyan'}`}>
                          {row.lightOn ? 'ON (HIGH)' : 'OFF (LOW)'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="two-col">
            <div>
              <h3 style={{ margin: '0 0 0.35rem', color: 'var(--cyan)' }}>7. Result</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                Measured Temp ({currentTemp.toFixed(1)} °C), Humidity ({currentHumidity.toFixed(1)}%), and Soil Moisture ({currentSoilMoisture.toFixed(1)}% — {isSoilDry ? 'DRY ALERT' : 'OPTIMAL'}), uploaded to ThingSpeak, and toggled the virtual LED &amp; 5V Relay ({lightOn ? 'ON' : 'OFF'}) via Blynk.
              </p>
            </div>
            <div>
              <h3 style={{ margin: '0 0 0.35rem', color: 'var(--cyan)' }}>8. Applications &amp; Conclusion</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                <strong>Applications:</strong> Automated smart irrigation, home lighting automation, greenhouse telemetry, and server-room monitoring.
                <br />
                <strong>Conclusion:</strong> Students can verify analog/digital wiring, level shifting, AT commands, cloud APIs, and load switching safely before hardware assembly.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
