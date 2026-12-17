import React from 'react';
import { useLab } from '../context/LabContext';

export default function HardwareSVG({ moduleFilter = 'all' }) {
  const {
    placedComponents,
    selectedComponentId,
    setSelectedComponentId,
    experimentStatus,
    lightOn,
    toggleLight,
    currentTemp,
    currentHumidity,
    currentSoilMoisture,
    isSoilDry,
    wifiStatus,
  } = useLab();

  const isRunning = experimentStatus === 'running';
  const showWires = placedComponents.wires;
  const ledWired =
    placedComponents.esp8266 &&
    placedComponents.led &&
    placedComponents.breadboard &&
    placedComponents.wires;
  const relayWired =
    placedComponents.esp8266 && placedComponents.relay && placedComponents.wires;
  const soilWired =
    placedComponents.arduino_uno &&
    placedComponents.soil_sensor &&
    placedComponents.esp01 &&
    placedComponents.logic_converter &&
    placedComponents.soil_alerts &&
    placedComponents.wires;

  const selStroke = (id) =>
    selectedComponentId === id ? '#22d3ee' : 'rgba(148, 163, 184, 0.35)';

  const showClimate = moduleFilter === 'all' || moduleFilter === 'climate';
  const showLight = moduleFilter === 'all' || moduleFilter === 'light';
  const showSoil = moduleFilter === 'all' || moduleFilter === 'soil';

  const viewBoxHeight = moduleFilter === 'all' ? 810 : 285;

  const climateY = 0;
  const lightY = moduleFilter === 'all' ? 275 : 0;
  const soilY = moduleFilter === 'all' ? 540 : 0;

  return (
    <svg
      viewBox={`0 0 980 ${viewBoxHeight}`}
      style={{
        width: '100%',
        height: moduleFilter === 'all' ? '640px' : '380px',
        display: 'block',
        userSelect: 'none',
      }}
      role="img"
      aria-label="Virtual IoT Lab Hardware Workbench"
    >
      <defs>
        <filter id="cyanGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="warmGlow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="10" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="pcbDark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#111c33" />
          <stop offset="100%" stopColor="#09101f" />
        </linearGradient>
        <linearGradient id="dhtBlue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0ea5e9" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
      </defs>

      {/* ================= MODULE A: CLIMATE TELEMETRY (ESP32 + DHT11) ================= */}
      {showClimate && (
        <g transform={`translate(0, ${climateY})`}>
          <text x="24" y="26" fill="#22d3ee" fontSize="11" fontFamily="monospace" fontWeight="700">
            MODULE A: CLIMATE TELEMETRY (ESP32 + DHT11 → THINGSPEAK)
          </text>

          {placedComponents.breadboard && (
            <g
              transform="translate(360, 44)"
              onClick={() => setSelectedComponentId('breadboard')}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x="0"
                y="0"
                width="340"
                height="195"
                rx="8"
                fill="#e2e8f0"
                stroke={selStroke('breadboard')}
                strokeWidth={selectedComponentId === 'breadboard' ? 3 : 1.5}
              />
              <line x1="16" y1="16" x2="324" y2="16" stroke="#ef4444" strokeWidth="2" />
              <line x1="16" y1="28" x2="324" y2="28" stroke="#2563eb" strokeWidth="2" />
              <text x="6" y="19" fill="#ef4444" fontSize="10" fontWeight="700">+</text>
              <text x="7" y="31" fill="#2563eb" fontSize="11" fontWeight="700">-</text>
              <line x1="16" y1="167" x2="324" y2="167" stroke="#ef4444" strokeWidth="2" />
              <line x1="16" y1="179" x2="324" y2="179" stroke="#2563eb" strokeWidth="2" />
              <rect x="14" y="92" width="312" height="12" rx="2" fill="#cbd5e1" />
              {Array.from({ length: 18 }).map((_, col) => {
                const cx = 24 + col * 17;
                return (
                  <g key={col}>
                    {[44, 58, 72, 118, 132, 146].map((cy) => (
                      <rect key={cy} x={cx} y={cy} width="5" height="5" rx="1" fill="#334155" />
                    ))}
                  </g>
                );
              })}
              <text x="16" y="101" fill="#475569" fontSize="8.5" fontFamily="monospace" fontWeight="700">
                830-POINT SOLDERLESS BREADBOARD
              </text>
            </g>
          )}

          {placedComponents.esp32 && (
            <g
              transform="translate(45, 46)"
              onClick={() => setSelectedComponentId('esp32')}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x="0"
                y="0"
                width="176"
                height="205"
                rx="10"
                fill="url(#pcbDark)"
                stroke={selStroke('esp32')}
                strokeWidth={selectedComponentId === 'esp32' ? 3 : 1.5}
              />
              <rect x="44" y="10" width="88" height="44" rx="4" fill="#94a3b8" stroke="#64748b" />
              <text x="88" y="36" textAnchor="middle" fill="#0f172a" fontSize="10" fontFamily="monospace" fontWeight="700">
                ESP-WROOM-32
              </text>
              <text x="88" y="84" textAnchor="middle" fill="#22d3ee" fontSize="12" fontFamily="monospace" fontWeight="700">
                ESP32 DevKit V1
              </text>
              <text x="88" y="102" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">
                {isRunning ? 'STATUS: RUNNING' : 'STATUS: READY'}
              </text>
              <circle cx="54" cy="126" r="5" fill={isRunning ? '#10b981' : '#334155'} filter={isRunning ? 'url(#cyanGlow)' : undefined} />
              <text x="64" y="130" fill="#cbd5e1" fontSize="8.5" fontFamily="monospace">PWR</text>
              <circle cx="106" cy="126" r="5" fill={wifiStatus === 'connected' && isRunning ? '#22d3ee' : '#334155'} filter={wifiStatus === 'connected' && isRunning ? 'url(#cyanGlow)' : undefined} />
              <text x="116" y="130" fill="#cbd5e1" fontSize="8.5" fontFamily="monospace">TX/WiFi</text>
              <rect x="66" y="182" width="44" height="20" rx="3" fill="#64748b" />
              <text x="88" y="195" textAnchor="middle" fill="#0f172a" fontSize="8" fontFamily="monospace" fontWeight="700">USB</text>

              <g fontFamily="monospace" fontSize="9" fontWeight="700">
                <circle cx="168" cy="60" r="4.5" fill="#ef4444" />
                <text x="158" y="63" textAnchor="end" fill="#fca5a5">3V3</text>
                <circle cx="168" cy="94" r="4.5" fill="#94a3b8" />
                <text x="158" y="97" textAnchor="end" fill="#cbd5e1">GND</text>
                <circle cx="168" cy="128" r="4.5" fill="#22d3ee" />
                <text x="158" y="131" textAnchor="end" fill="#22d3ee">GPIO 15</text>
              </g>
            </g>
          )}

          {placedComponents.dht11 && (
            <g
              transform="translate(415, 74)"
              onClick={() => setSelectedComponentId('dht11')}
              style={{ cursor: 'pointer' }}
            >
              <rect x="0" y="0" width="92" height="92" rx="6" fill="url(#dhtBlue)" stroke={selStroke('dht11')} strokeWidth={selectedComponentId === 'dht11' ? 3 : 1.5} />
              {[14, 28, 42].map((y) => (
                <rect key={y} x="14" y={y} width="64" height="7" rx="2" fill="rgba(7, 17, 34, 0.45)" />
              ))}
              <text x="46" y="68" textAnchor="middle" fill="#ffffff" fontSize="11" fontFamily="monospace" fontWeight="700">DHT11</text>
              <text x="46" y="82" textAnchor="middle" fill="#e0f2fe" fontSize="8.5" fontFamily="monospace">
                {currentTemp.toFixed(1)}°C | {Math.round(currentHumidity)}%
              </text>
              <rect x="20" y="92" width="4" height="24" fill="#cbd5e1" />
              <text x="22" y="128" textAnchor="middle" fill="#ef4444" fontSize="9" fontFamily="monospace" fontWeight="700">VCC</text>
              <rect x="44" y="92" width="4" height="24" fill="#cbd5e1" />
              <text x="46" y="128" textAnchor="middle" fill="#0891b2" fontSize="9" fontFamily="monospace" fontWeight="700">DATA</text>
              <rect x="68" y="92" width="4" height="24" fill="#cbd5e1" />
              <text x="70" y="128" textAnchor="middle" fill="#334155" fontSize="9" fontFamily="monospace" fontWeight="700">GND</text>
            </g>
          )}

          {showWires && placedComponents.esp32 && placedComponents.dht11 && (
            <g fill="none" strokeWidth="3" strokeLinecap="round">
              <path d="M 213 106 C 290 106, 320 200, 437 190" stroke="#ef4444" />
              <path d="M 213 140 C 300 140, 345 216, 485 190" stroke="#94a3b8" />
              <path d="M 213 174 C 315 174, 355 204, 461 190" stroke="#22d3ee" />
              {isRunning && (
                <path d="M 213 174 C 315 174, 355 204, 461 190" stroke="#ffffff" strokeWidth="2" strokeDasharray="6 10">
                  <animate attributeName="stroke-dashoffset" from="32" to="0" dur="1.1s" repeatCount="indefinite" />
                </path>
              )}
              <g fontFamily="monospace" fontSize="8.5" fontWeight="700">
                <rect x="242" y="92" width="112" height="16" rx="4" fill="#0f172a" stroke="#ef4444" strokeWidth="1" />
                <text x="298" y="103" textAnchor="middle" fill="#fca5a5">VCC → ESP32 3V3</text>
                <rect x="242" y="130" width="112" height="16" rx="4" fill="#0f172a" stroke="#94a3b8" strokeWidth="1" />
                <text x="298" y="141" textAnchor="middle" fill="#e2e8f0">GND → ESP32 GND</text>
                <rect x="236" y="166" width="124" height="16" rx="4" fill="#0f172a" stroke="#22d3ee" strokeWidth="1" />
                <text x="298" y="177" textAnchor="middle" fill="#22d3ee">DATA → GPIO 15</text>
              </g>
            </g>
          )}

          {placedComponents.led && placedComponents.breadboard && (
            <g transform="translate(555, 84)" onClick={() => setSelectedComponentId('led')} style={{ cursor: 'pointer' }}>
              <line x1="0" y1="62" x2="22" y2="62" stroke="#cbd5e1" strokeWidth="2.5" />
              <rect x="22" y="54" width="44" height="16" rx="5" fill="#e2c799" stroke="#92400e" strokeWidth="1" />
              <rect x="30" y="54" width="4" height="16" fill="#dc2626" />
              <rect x="38" y="54" width="4" height="16" fill="#dc2626" />
              <rect x="46" y="54" width="4" height="16" fill="#78350f" />
              <rect x="56" y="54" width="3" height="16" fill="#eab308" />
              <line x1="66" y1="62" x2="86" y2="62" stroke="#cbd5e1" strokeWidth="2.5" />
              <text x="44" y="46" textAnchor="middle" fill="#0f172a" fontSize="8.5" fontFamily="monospace" fontWeight="700">220Ω Resistor</text>
              <g transform="translate(88, 22)">
                {lightOn && ledWired && <circle cx="16" cy="20" r="24" fill="rgba(250, 204, 21, 0.35)" filter="url(#warmGlow)" />}
                <path d="M 4 30 L 4 18 A 12 12 0 0 1 28 18 L 28 30 Z" fill={lightOn && ledWired ? '#facc15' : '#475569'} stroke={selStroke('led')} strokeWidth="1.5" />
                <rect x="2" y="29" width="28" height="5" rx="1" fill="#334155" />
                <line x1="10" y1="34" x2="10" y2="48" stroke="#ef4444" strokeWidth="2.5" />
                <line x1="22" y1="34" x2="22" y2="48" stroke="#334155" strokeWidth="2.5" />
                <text x="16" y="-2" textAnchor="middle" fill="#0f172a" fontSize="8.5" fontFamily="monospace" fontWeight="700">DEMO LED</text>
              </g>
            </g>
          )}
        </g>
      )}

      {/* ================= MODULE B: LIGHT CONTROL (ESP8266 + BLYNK + RELAY) ================= */}
      {showLight && (
        <g transform={`translate(0, ${lightY})`}>
          {moduleFilter === 'all' && <line x1="20" y1="0" x2="960" y2="0" stroke="rgba(56, 189, 248, 0.16)" strokeDasharray="6 6" />}
          <text x="24" y="24" fill="#f59e0b" fontSize="11" fontFamily="monospace" fontWeight="700">
            MODULE B: MOBILE LIGHT CONTROL (ESP8266 NODEMCU + BLYNK V0/D1 → 220Ω LED &amp; 5V RELAY)
          </text>

          {placedComponents.esp8266 && (
            <g transform="translate(45, 42)" onClick={() => setSelectedComponentId('esp8266')} style={{ cursor: 'pointer' }}>
              <rect x="0" y="0" width="184" height="190" rx="10" fill="url(#pcbDark)" stroke={selStroke('esp8266')} strokeWidth={selectedComponentId === 'esp8266' ? 3 : 1.5} />
              <rect x="46" y="10" width="92" height="40" rx="4" fill="#cbd5e1" />
              <text x="92" y="34" textAnchor="middle" fill="#0f172a" fontSize="10" fontFamily="monospace" fontWeight="700">ESP-12E Wi-Fi</text>
              <text x="92" y="76" textAnchor="middle" fill="#f59e0b" fontSize="11.5" fontFamily="monospace" fontWeight="700">ESP8266 NodeMCU</text>
              <text x="92" y="94" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">Blynk Pin D1: {lightOn ? 'HIGH (1)' : 'LOW (0)'}</text>

              <g
                transform="translate(50, 108)"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleLight('NodeMCU Hardware Button');
                }}
                style={{ cursor: 'pointer' }}
              >
                <rect x="0" y="0" width="84" height="26" rx="5" fill={lightOn ? 'rgba(245, 158, 11, 0.22)' : 'rgba(30, 41, 59, 0.9)'} stroke="#f59e0b" strokeWidth="1" />
                <text x="42" y="16" textAnchor="middle" fill="#fcd34d" fontSize="8.5" fontFamily="monospace" fontWeight="700">TEST D1 TOGGLE</text>
              </g>

              <g fontFamily="monospace" fontSize="9" fontWeight="700">
                <circle cx="176" cy="54" r="4.5" fill="#f59e0b" />
                <text x="166" y="57" textAnchor="end" fill="#fcd34d">D1 (GPIO5)</text>
                <circle cx="176" cy="90" r="4.5" fill="#ef4444" />
                <text x="166" y="93" textAnchor="end" fill="#fca5a5">VIN (5V)</text>
                <circle cx="176" cy="126" r="4.5" fill="#94a3b8" />
                <text x="166" y="129" textAnchor="end" fill="#cbd5e1">GND</text>
              </g>
            </g>
          )}

          {placedComponents.relay && (
            <g transform="translate(415, 50)" onClick={() => setSelectedComponentId('relay')} style={{ cursor: 'pointer' }}>
              <rect x="0" y="0" width="235" height="168" rx="8" fill="#0c1b33" stroke={selStroke('relay')} strokeWidth={selectedComponentId === 'relay' ? 3 : 1.5} />
              <rect x="72" y="18" width="96" height="84" rx="5" fill="#0284c7" stroke="#38bdf8" strokeWidth="1" />
              <text x="120" y="45" textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="monospace" fontWeight="700">5V RELAY</text>
              <text x="120" y="61" textAnchor="middle" fill="#bae6fd" fontSize="8.5" fontFamily="monospace">10A 250VAC</text>
              <text x="120" y="84" textAnchor="middle" fill={lightOn && relayWired ? '#fde047' : '#cbd5e1'} fontSize="9" fontFamily="monospace" fontWeight="700">
                {lightOn && relayWired ? 'CLOSED (ON)' : 'OPEN (OFF)'}
              </text>
              <circle cx="88" cy="126" r="5" fill="#ef4444" />
              <text x="98" y="130" fill="#cbd5e1" fontSize="8" fontFamily="monospace">PWR</text>
              <circle cx="134" cy="126" r="5" fill={lightOn && relayWired ? '#22c55e' : '#334155'} filter={lightOn && relayWired ? 'url(#cyanGlow)' : undefined} />
              <text x="144" y="130" fill="#cbd5e1" fontSize="8" fontFamily="monospace">TRIG</text>

              <g fontFamily="monospace" fontSize="9" fontWeight="700">
                <circle cx="10" cy="44" r="4.5" fill="#a855f7" />
                <text x="20" y="47" fill="#d8b4fe">IN</text>
                <circle cx="10" cy="80" r="4.5" fill="#ef4444" />
                <text x="20" y="83" fill="#fca5a5">VCC</text>
                <circle cx="10" cy="116" r="4.5" fill="#94a3b8" />
                <text x="20" y="119" fill="#cbd5e1">GND</text>
              </g>
            </g>
          )}

          {placedComponents.relay && (
            <g transform="translate(755, 50)">
              <rect x="0" y="0" width="175" height="168" rx="10" fill="rgba(15, 23, 42, 0.85)" stroke={lightOn && relayWired ? '#facc15' : 'rgba(148,163,184,0.25)'} strokeWidth="1.5" />
              <text x="87" y="24" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily="monospace" fontWeight="700">PHYSICAL AC LOAD</text>
              {lightOn && relayWired && <circle cx="87" cy="84" r="44" fill="rgba(250, 204, 21, 0.28)" filter="url(#warmGlow)" />}
              <circle cx="87" cy="78" r="26" fill={lightOn && relayWired ? '#fde047' : '#1e293b'} stroke={lightOn && relayWired ? '#facc15' : '#475569'} strokeWidth="2" />
              <rect x="76" y="102" width="22" height="14" rx="3" fill="#64748b" />
              <text x="87" y="144" textAnchor="middle" fill={lightOn && relayWired ? '#fde047' : '#94a3b8'} fontSize="10" fontFamily="monospace" fontWeight="700">
                {lightOn && relayWired ? 'LAMP: ON (230V)' : 'LAMP: OFF'}
              </text>
              {showWires && (
                <g fill="none" strokeWidth="2.8">
                  <path d="M -112 43 L -22 43 L 61 108" stroke={lightOn ? '#facc15' : '#64748b'} />
                  <path d="M -112 79 L -28 79 L 61 114" stroke="#ef4444" />
                </g>
              )}
            </g>
          )}

          {showWires && placedComponents.esp8266 && placedComponents.relay && (
            <g fill="none" strokeWidth="3" strokeLinecap="round">
              <path d="M 221 96 L 425 94" stroke="#a855f7" />
              <path d="M 221 132 L 425 130" stroke="#ef4444" />
              <path d="M 221 168 L 425 166" stroke="#94a3b8" />
              <g fontFamily="monospace" fontSize="8.5" fontWeight="700">
                <rect x="266" y="79" width="114" height="16" rx="4" fill="#0f172a" stroke="#a855f7" strokeWidth="1" />
                <text x="323" y="90" textAnchor="middle" fill="#d8b4fe">D1 → RELAY IN</text>
                <rect x="266" y="115" width="114" height="16" rx="4" fill="#0f172a" stroke="#ef4444" strokeWidth="1" />
                <text x="323" y="126" textAnchor="middle" fill="#fca5a5">VIN → RELAY VCC</text>
                <rect x="266" y="151" width="114" height="16" rx="4" fill="#0f172a" stroke="#94a3b8" strokeWidth="1" />
                <text x="323" y="162" textAnchor="middle" fill="#cbd5e1">GND → RELAY GND</text>
              </g>
            </g>
          )}
        </g>
      )}

      {/* ================= MODULE C: SOIL MOISTURE MONITOR (ARDUINO UNO R3 + ESP-01 + LEVEL SHIFTER) ================= */}
      {showSoil && (
        <g transform={`translate(0, ${soilY})`}>
          {moduleFilter === 'all' && <line x1="20" y1="0" x2="960" y2="0" stroke="rgba(16, 185, 129, 0.18)" strokeDasharray="6 6" />}
          <text x="24" y="24" fill="#10b981" fontSize="11" fontFamily="monospace" fontWeight="700">
            MODULE C: SMART SOIL MOISTURE MONITOR (ARDUINO UNO R3 + ESP-01 AT COMMANDS + LEVEL SHIFTER + ALERT LEDs)
          </text>

          {/* Soil Moisture Sensor */}
          {placedComponents.soil_sensor && (
            <g transform="translate(36, 48)" onClick={() => setSelectedComponentId('soil_sensor')} style={{ cursor: 'pointer' }}>
              <rect x="0" y="0" width="142" height="182" rx="8" fill="#0d1b2e" stroke={selStroke('soil_sensor')} strokeWidth={selectedComponentId === 'soil_sensor' ? 3 : 1.5} />
              <text x="71" y="24" textAnchor="middle" fill="#34d399" fontSize="10" fontFamily="monospace" fontWeight="700">SOIL SENSOR</text>
              {/* Two metal fork probes */}
              <rect x="44" y="38" width="14" height="84" rx="4" fill="#94a3b8" stroke="#cbd5e1" />
              <rect x="84" y="38" width="14" height="84" rx="4" fill="#94a3b8" stroke="#cbd5e1" />
              <text x="71" y="144" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontFamily="monospace" fontWeight="700">
                {currentSoilMoisture.toFixed(1)}%
              </text>
              <text x="71" y="162" textAnchor="middle" fill={isSoilDry ? '#fb7185' : '#34d399'} fontSize="8.5" fontFamily="monospace" fontWeight="700">
                {isSoilDry ? 'SOIL TOO DRY' : 'OPTIMAL'}
              </text>
              <circle cx="136" cy="70" r="4" fill="#ef4444" />
              <circle cx="136" cy="100" r="4" fill="#94a3b8" />
              <circle cx="136" cy="130" r="4" fill="#10b981" />
            </g>
          )}

          {/* Arduino Uno R3 */}
          {placedComponents.arduino_uno && (
            <g transform="translate(260, 44)" onClick={() => setSelectedComponentId('arduino_uno')} style={{ cursor: 'pointer' }}>
              <rect x="0" y="0" width="215" height="190" rx="10" fill="#0c2840" stroke={selStroke('arduino_uno')} strokeWidth={selectedComponentId === 'arduino_uno' ? 3 : 1.5} />
              <rect x="-10" y="28" width="24" height="32" rx="3" fill="#94a3b8" />
              <text x="107" y="32" textAnchor="middle" fill="#38bdf8" fontSize="12" fontFamily="monospace" fontWeight="700">ARDUINO UNO R3</text>
              <rect x="48" y="54" width="120" height="44" rx="4" fill="#1e293b" stroke="#475569" />
              <text x="108" y="80" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontFamily="monospace" fontWeight="700">ATmega328P</text>
              <text x="108" y="120" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
                AT UART: D2(RX) / D3(TX)
              </text>
              <text x="108" y="138" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
                Alerts: D8(Red) / D9(Green)
              </text>

              <g fontFamily="monospace" fontSize="8.5" fontWeight="700">
                <circle cx="8" cy="74" r="4" fill="#ef4444" />
                <text x="16" y="77" fill="#fca5a5">5V</text>
                <circle cx="8" cy="104" r="4" fill="#94a3b8" />
                <text x="16" y="107" fill="#cbd5e1">GND</text>
                <circle cx="8" cy="134" r="4" fill="#10b981" />
                <text x="16" y="137" fill="#6ee7b7">A0</text>

                <circle cx="207" cy="64" r="4" fill="#38bdf8" />
                <text x="197" y="67" textAnchor="end" fill="#7dd3fc">D2 RX</text>
                <circle cx="207" cy="96" r="4" fill="#38bdf8" />
                <text x="197" y="99" textAnchor="end" fill="#7dd3fc">D3 TX</text>
                <circle cx="207" cy="134" r="4" fill="#f43f5e" />
                <text x="197" y="137" textAnchor="end" fill="#fda4af">D8/D9</text>
              </g>
            </g>
          )}

          {/* Logic Level Converter (5V <-> 3.3V) */}
          {placedComponents.logic_converter && (
            <g transform="translate(555, 52)" onClick={() => setSelectedComponentId('logic_converter')} style={{ cursor: 'pointer' }}>
              <rect x="0" y="0" width="128" height="82" rx="6" fill="#3b0764" stroke={selStroke('logic_converter')} strokeWidth={selectedComponentId === 'logic_converter' ? 3 : 1.5} />
              <text x="64" y="24" textAnchor="middle" fill="#e9d5ff" fontSize="9.5" fontFamily="monospace" fontWeight="700">LOGIC LEVEL</text>
              <text x="64" y="39" textAnchor="middle" fill="#e9d5ff" fontSize="9.5" fontFamily="monospace" fontWeight="700">CONVERTER</text>
              <text x="64" y="62" textAnchor="middle" fill="#d8b4fe" fontSize="8.5" fontFamily="monospace">5V HV ↔ 3.3V LV</text>
            </g>
          )}

          {/* ESP-01 Wi-Fi Module */}
          {placedComponents.esp01 && (
            <g transform="translate(755, 44)" onClick={() => setSelectedComponentId('esp01')} style={{ cursor: 'pointer' }}>
              <rect x="0" y="0" width="175" height="96" rx="8" fill="#0f172a" stroke={selStroke('esp01')} strokeWidth={selectedComponentId === 'esp01' ? 3 : 1.5} />
              <text x="87" y="26" textAnchor="middle" fill="#38bdf8" fontSize="11" fontFamily="monospace" fontWeight="700">ESP8266 ESP-01</text>
              <text x="87" y="46" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">3.3V Wi-Fi (AT Mode)</text>
              <text x="87" y="66" textAnchor="middle" fill={wifiStatus === 'connected' ? '#34d399' : '#fb7185'} fontSize="8.5" fontFamily="monospace" fontWeight="700">
                {wifiStatus === 'connected' ? 'AT+CWJAP: CONNECTED' : 'AT: DISCONNECTED'}
              </text>
              <text x="87" y="82" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontFamily="monospace">TX→RX(D2) | RX←TX(D3)</text>
            </g>
          )}

          {/* Red LED + Green LED + Buzzer */}
          {placedComponents.soil_alerts && (
            <g transform="translate(555, 152)" onClick={() => setSelectedComponentId('soil_alerts')} style={{ cursor: 'pointer' }}>
              <rect x="0" y="0" width="375" height="82" rx="8" fill="rgba(15,23,42,0.9)" stroke={selStroke('soil_alerts')} strokeWidth={selectedComponentId === 'soil_alerts' ? 3 : 1.5} />
              <text x="16" y="20" fill="#cbd5e1" fontSize="9" fontFamily="monospace" fontWeight="700">
                SOIL MOISTURE ALERT INDICATORS (+ 220Ω RESISTORS)
              </text>

              {/* Red LED */}
              {isSoilDry && soilWired && <circle cx="52" cy="50" r="20" fill="rgba(244, 63, 94, 0.45)" filter="url(#warmGlow)" />}
              <circle cx="52" cy="50" r="11" fill={isSoilDry && soilWired ? '#f43f5e' : '#334155'} stroke="#fda4af" />
              <text x="72" y="54" fill={isSoilDry ? '#fda4af' : '#94a3b8'} fontSize="9" fontFamily="monospace" fontWeight="700">
                RED LED (DRY)
              </text>

              {/* Green LED */}
              {!isSoilDry && soilWired && <circle cx="195" cy="50" r="20" fill="rgba(16, 185, 129, 0.45)" filter="url(#cyanGlow)" />}
              <circle cx="195" cy="50" r="11" fill={!isSoilDry && soilWired ? '#10b981' : '#334155'} stroke="#6ee7b7" />
              <text x="214" y="54" fill={!isSoilDry ? '#6ee7b7' : '#94a3b8'} fontSize="9" fontFamily="monospace" fontWeight="700">
                GREEN LED (OK)
              </text>

              {/* Buzzer */}
              <circle cx="322" cy="50" r="13" fill="#1e293b" stroke={isSoilDry ? '#fbbf24' : '#475569'} strokeWidth="2" />
              <circle cx="322" cy="50" r="4" fill={isSoilDry ? '#fbbf24' : '#64748b'} />
              <text x="342" y="54" fill={isSoilDry ? '#fde68a' : '#64748b'} fontSize="8.5" fontFamily="monospace" fontWeight="700">
                {isSoilDry ? 'BEEP' : 'MUTE'}
              </text>
            </g>
          )}

          {/* Soil Module Jumper Wires */}
          {showWires && placedComponents.arduino_uno && placedComponents.soil_sensor && (
            <g fill="none" strokeWidth="2.8">
              <path d="M 172 118 L 268 118" stroke="#ef4444" />
              <path d="M 172 148 L 268 148" stroke="#94a3b8" />
              <path d="M 172 178 L 268 178" stroke="#10b981" />
              <rect x="184" y="162" width="72" height="14" rx="3" fill="#0f172a" stroke="#10b981" strokeWidth="1" />
              <text x="220" y="172" textAnchor="middle" fill="#6ee7b7" fontSize="8" fontFamily="monospace" fontWeight="700">A0 → A0</text>
            </g>
          )}

          {showWires && placedComponents.arduino_uno && placedComponents.logic_converter && placedComponents.esp01 && (
            <g fill="none" strokeWidth="2.8">
              <path d="M 467 108 L 555 88" stroke="#38bdf8" />
              <path d="M 467 140 L 555 106" stroke="#a855f7" />
              <path d="M 683 88 L 755 88" stroke="#38bdf8" />
              <path d="M 683 106 L 755 106" stroke="#a855f7" />
            </g>
          )}

          {showWires && placedComponents.arduino_uno && placedComponents.soil_alerts && (
            <path d="M 467 178 L 555 190" fill="none" stroke="#f43f5e" strokeWidth="2.8" />
          )}
        </g>
      )}
    </svg>
  );
}
