import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import {
  COMPONENTS_CATALOG,
  EXPERIMENT_STEPS,
  INITIAL_SAMPLE_DATA,
  WIRING_CONNECTIONS,
} from '../data/labData';

const LabContext = createContext(null);

const formatTime = (date = new Date()) => date.toTimeString().split(' ')[0];

const formatTimeMs = (date = new Date()) => {
  const base = date.toTimeString().split(' ')[0];
  const ms = String(date.getMilliseconds()).padStart(3, '0').slice(0, 2);
  return `${base}.${ms}`;
};

export function LabProvider({ children }) {
  const [activeTab, setActiveTab] = useState('lab');

  const [placedComponents, setPlacedComponents] = useState({
    esp32: true,
    dht11: true,
    arduino_uno: true,
    soil_sensor: true,
    esp01: true,
    logic_converter: true,
    soil_alerts: true,
    esp8266: true,
    relay: true,
    led: true,
    breadboard: true,
    wires: true,
  });

  const [selectedComponentId, setSelectedComponentId] = useState('esp32');
  const [wiringVerified, setWiringVerified] = useState(null);

  const [experimentStatus, setExperimentStatus] = useState('idle');
  const [sampleIntervalMs, setSampleIntervalMs] = useState(2500);

  const [targetTemp, setTargetTemp] = useState(29.4);
  const [targetHumidity, setTargetHumidity] = useState(62);
  const [targetSoilMoisture, setTargetSoilMoisture] = useState(42);
  const [dryThreshold, setDryThreshold] = useState(35);
  const [realisticNoise, setRealisticNoise] = useState(true);

  const [currentTemp, setCurrentTemp] = useState(29.4);
  const [currentHumidity, setCurrentHumidity] = useState(62.0);
  const [currentSoilMoisture, setCurrentSoilMoisture] = useState(42.0);

  const [lightOn, setLightOn] = useState(false);
  const [blynkConfig, setBlynkConfig] = useState({
    templateName: 'IoT Smart Light Control',
    datastream: 'V0 (Pin D1)',
    authToken: 'BLYNK_DEMO_TOKEN_8266',
    connected: true,
  });

  const [wifiSsid, setWifiSsid] = useState('IoT_Lab_WiFi_2.4GHz');
  const [wifiStatus, setWifiStatus] = useState('connected');
  const [wifiSignal, setWifiSignal] = useState(-48);
  const [ipAddress] = useState('192.168.1.100');

  const [cloudMode, setCloudMode] = useState('simulation');
  const [tsChannelId, setTsChannelId] = useState('');
  const [tsWriteApiKey, setTsWriteApiKey] = useState('');
  const [cloudStatus, setCloudStatus] = useState('idle');
  const [cloudError, setCloudError] = useState('');
  const [lastUploadTime, setLastUploadTime] = useState('Not uploaded yet');
  const [uploadCount, setUploadCount] = useState(0);
  const [lastEntryId, setLastEntryId] = useState(104);

  const [sensorHistory, setSensorHistory] = useState(INITIAL_SAMPLE_DATA);
  const [serialLogs, setSerialLogs] = useState([
    { id: 1, time: formatTimeMs(), level: 'info', text: 'Virtual Lab Ready. Press START EXPERIMENT to begin.' },
    { id: 2, time: formatTimeMs(), level: 'blynk', text: '[Blynk] ESP8266 NodeMCU standby on Pin D1 (Datastream V0).' },
    { id: 3, time: formatTimeMs(), level: 'data', text: '[Arduino+ESP01] Soil probe A0 & Red/Green Alert LEDs initialized.' },
  ]);

  const [completedSteps, setCompletedSteps] = useState({ 1: true, 2: true, 3: true });

  const latestRef = useRef({});
  latestRef.current = {
    targetTemp,
    targetHumidity,
    targetSoilMoisture,
    dryThreshold,
    realisticNoise,
    lightOn,
    wifiStatus,
    cloudMode,
    tsChannelId,
    tsWriteApiKey,
    placedComponents,
    uploadCount,
    lastEntryId,
  };

  const timerRef = useRef(null);
  const wifiTimerRef = useRef(null);
  const logIdRef = useRef(10);

  const isSoilDry = currentSoilMoisture < dryThreshold;

  const appendLog = useCallback((text, level = 'info') => {
    logIdRef.current += 1;
    setSerialLogs((prev) => [
      ...prev.slice(-149),
      { id: logIdRef.current, time: formatTimeMs(), level, text },
    ]);
  }, []);

  const clearLogs = useCallback(() => setSerialLogs([]), []);

  const clearGraphData = useCallback(() => {
    setSensorHistory([]);
    appendLog('Graph history cleared by user.', 'warn');
  }, [appendLog]);

  const toggleComponent = useCallback(
    (id) => {
      setPlacedComponents((prev) => {
        const nextVal = !prev[id];
        const comp = COMPONENTS_CATALOG.find((c) => c.id === id);
        appendLog(
          `${comp ? comp.shortName : id} ${nextVal ? 'placed on' : 'removed from'} virtual workspace.`,
          nextVal ? 'info' : 'warn'
        );
        return { ...prev, [id]: nextVal };
      });
      setWiringVerified(null);
    },
    [appendLog]
  );

  const verifyWiring = useCallback(() => {
    const missing = [];
    WIRING_CONNECTIONS.forEach((conn) => {
      const missingComps = conn.requiredComponents.filter((c) => !placedComponents[c]);
      if (missingComps.length > 0) {
        missing.push({
          connection: `${conn.from} → ${conn.to}`,
          missingComps,
        });
      }
    });

    const ok = missing.length === 0;
    const result = { ok, missing, checkedAt: formatTime() };
    setWiringVerified(result);

    if (ok) {
      appendLog(
        'Wiring check PASSED: DHT11 (ESP32 GPIO15), Soil+ESP-01 (Arduino A0/D2/D3 via Level Shifter), & ESP8266 (D1→LED/Relay).',
        'success'
      );
      setCompletedSteps((prev) => ({ ...prev, 1: true, 2: true, 3: true, 4: true }));
    } else {
      appendLog(`Wiring check FAILED: ${missing.length} connection(s) incomplete.`, 'error');
    }
    return result;
  }, [placedComponents, appendLog]);

  const toggleWifi = useCallback(() => {
    if (wifiTimerRef.current) {
      clearTimeout(wifiTimerRef.current);
      wifiTimerRef.current = null;
    }

    if (wifiStatus === 'connected' || wifiStatus === 'connecting') {
      setWifiStatus('disconnected');
      setCloudStatus('idle');
      appendLog(`Wi-Fi disconnected from "${wifiSsid}".`, 'warn');
    } else {
      setWifiStatus('connecting');
      appendLog(`Connecting to Wi-Fi (${wifiSsid})...`, 'info');
      wifiTimerRef.current = setTimeout(() => {
        setWifiStatus('connected');
        appendLog('Wi-Fi connected!', 'success');
        appendLog(`IP Address: ${ipAddress}`, 'info');
        setCompletedSteps((prev) => ({ ...prev, 5: true }));
      }, 950);
    }
  }, [wifiStatus, wifiSsid, ipAddress, appendLog]);

  const toggleLight = useCallback(
    (source = 'Blynk iOS App') => {
      const { placedComponents: placed, wifiStatus: wifi } = latestRef.current;

      if (!placed.esp8266) {
        appendLog('Cannot toggle light: ESP8266 NodeMCU is not placed on workspace!', 'error');
        return;
      }

      if (source.includes('Blynk') && wifi !== 'connected') {
        appendLog('Blynk Command Failed: Wi-Fi is Disconnected. Connect Wi-Fi to control wirelessly.', 'error');
        return;
      }

      setLightOn((prev) => {
        const next = !prev;
        const stateText = next ? 'ON (HIGH)' : 'OFF (LOW)';
        const activeLoad = placed.relay || placed.led;
        appendLog(
          `[${source}] V0 -> ${next ? 1 : 0} | Pin D1 (GPIO5) ${stateText}${
            activeLoad ? ' -> Relay & 220Ω LED updated' : ' (No load attached!)'
          }`,
          'blynk'
        );
        setCompletedSteps((s) => ({ ...s, 7: true }));
        return next;
      });
    },
    [appendLog]
  );

  const uploadToThingSpeak = useCallback(
    async (tempVal, humVal, lightVal, soilVal = currentSoilMoisture) => {
      const {
        wifiStatus: wifi,
        cloudMode: mode,
        tsChannelId: channelId,
        tsWriteApiKey: writeKey,
      } = latestRef.current;

      if (wifi !== 'connected') {
        setCloudStatus('error');
        setCloudError('Wi-Fi disconnected. Cannot reach ThingSpeak cloud.');
        appendLog('Cloud upload skipped: Wi-Fi disconnected.', 'error');
        return;
      }

      appendLog('Sending data to cloud...', 'info');
      setCloudStatus('uploading');
      setCloudError('');

      if (mode === 'simulation') {
        await new Promise((r) => setTimeout(r, 250));
        setCloudStatus('connected');
        setLastUploadTime(formatTime());
        setUploadCount((c) => c + 1);
        setLastEntryId((id) => id + 1);
        appendLog('Data uploaded successfully.', 'success');
        setCompletedSteps((s) => ({ ...s, 9: true }));
        return;
      }

      if (mode === 'direct') {
        if (!writeKey.trim()) {
          setCloudStatus('error');
          setCloudError('ThingSpeak Write API Key is missing. Enter it in Settings or switch to Simulation Mode.');
          appendLog('ThingSpeak Error: Missing Write API Key.', 'error');
          return;
        }
        try {
          const url = `https://api.thingspeak.com/update?api_key=${encodeURIComponent(
            writeKey.trim()
          )}&field1=${encodeURIComponent(tempVal)}&field2=${encodeURIComponent(humVal)}&field3=${
            lightVal ? 1 : 0
          }&field4=${encodeURIComponent(soilVal)}`;
          const res = await fetch(url);
          const text = await res.text();
          const entryNum = parseInt(text, 10);
          if (!res.ok || !entryNum || entryNum === 0) {
            throw new Error(
              entryNum === 0
                ? 'ThingSpeak rejected update (0) — free channels enforce a 15-second minimum interval.'
                : `HTTP ${res.status}`
            );
          }
          setCloudStatus('connected');
          setLastUploadTime(formatTime());
          setUploadCount((c) => c + 1);
          setLastEntryId(entryNum);
          appendLog(`Data uploaded successfully to ThingSpeak Channel ${channelId || '(API Key)'} (Entry #${entryNum}).`, 'success');
          setCompletedSteps((s) => ({ ...s, 9: true }));
        } catch (err) {
          setCloudStatus('error');
          setCloudError(err.message || 'Direct ThingSpeak request failed.');
          appendLog(`ThingSpeak upload failed: ${err.message}`, 'error');
        }
        return;
      }

      if (mode === 'proxy') {
        try {
          const res = await fetch('/api/thingspeak/update', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              field1: tempVal,
              field2: humVal,
              field3: lightVal ? 1 : 0,
              field4: soilVal,
              channelId: channelId.trim() || undefined,
            }),
          });
          const data = await res.json();
          if (!res.ok || !data.ok) {
            throw new Error(data.error || `Proxy error (${res.status})`);
          }
          setCloudStatus('connected');
          setLastUploadTime(formatTime());
          setUploadCount((c) => c + 1);
          setLastEntryId(data.entryId || latestRef.current.lastEntryId + 1);
          appendLog(`Data uploaded via secure backend proxy (Entry #${data.entryId}).`, 'success');
          setCompletedSteps((s) => ({ ...s, 9: true }));
        } catch (err) {
          setCloudStatus('error');
          setCloudError(`${err.message} (Run "npm run proxy" in a second terminal)`);
          appendLog(`Backend proxy upload failed: ${err.message}`, 'error');
        }
      }
    },
    [appendLog, currentSoilMoisture]
  );

  const runSimulationTick = useCallback(async () => {
    const {
      targetTemp: tBase,
      targetHumidity: hBase,
      targetSoilMoisture: sBase,
      dryThreshold: dryLimit,
      realisticNoise: noise,
      lightOn: isLightOn,
      placedComponents: placed,
    } = latestRef.current;

    if (!placed.esp32 || !placed.dht11) {
      appendLog('Sensor Read Error: ESP32 or DHT11 missing from workspace.', 'error');
      return;
    }

    const tDelta = noise ? (Math.random() - 0.5) * 0.6 : 0;
    const hDelta = noise ? (Math.random() - 0.5) * 1.4 : 0;
    const sDelta = noise ? (Math.random() - 0.5) * 1.8 : 0;

    const nextTemp = Number(Math.min(40, Math.max(15, tBase + tDelta)).toFixed(1));
    const nextHum = Number(Math.min(90, Math.max(20, hBase + hDelta)).toFixed(1));
    const nextSoil = Number(Math.min(100, Math.max(0, sBase + sDelta)).toFixed(1));

    setCurrentTemp(nextTemp);
    setCurrentHumidity(nextHum);
    setCurrentSoilMoisture(nextSoil);

    const timeLabel = formatTime();
    setSensorHistory((prev) => [
      ...prev.slice(-29),
      { time: timeLabel, temp: nextTemp, humidity: nextHum, soilMoisture: nextSoil, lightOn: isLightOn },
    ]);

    appendLog(`Temperature: ${nextTemp} °C`, 'data');
    appendLog(`Humidity: ${Math.round(nextHum)}%`, 'data');

    if (placed.arduino_uno && placed.soil_sensor) {
      const dry = nextSoil < dryLimit;
      appendLog(
        `[Arduino+ESP01] AT+CIPSEND -> Soil Moisture: ${nextSoil}% | ${
          dry ? 'DRY ALERT (Red LED + Buzzer ON)' : 'OPTIMAL (Green LED ON)'
        }`,
        dry ? 'error' : 'success'
      );
      if (dry) {
        setCompletedSteps((s) => ({ ...s, 7: true }));
      }
    }

    await uploadToThingSpeak(nextTemp, nextHum, isLightOn, nextSoil);
  }, [appendLog, uploadToThingSpeak]);

  const startExperiment = useCallback(() => {
    if (!placedComponents.esp32 || !placedComponents.dht11) {
      appendLog('Cannot start: Place both ESP32 and DHT11 on the Virtual Lab workspace first.', 'error');
      return;
    }
    if (timerRef.current) clearInterval(timerRef.current);

    setExperimentStatus('running');
    setCompletedSteps((s) => ({ ...s, 6: true, 8: true }));

    appendLog('Initializing DHT11 sensor...', 'info');
    if (placedComponents.arduino_uno && placedComponents.esp01) {
      appendLog('[ESP-01] AT -> OK | AT+CWMODE=1 -> OK', 'info');
    }

    if (wifiStatus === 'connected') {
      appendLog('Connecting to Wi-Fi...', 'info');
      appendLog('Wi-Fi connected!', 'success');
      appendLog(`IP Address: ${ipAddress}`, 'info');
    } else {
      appendLog('Warning: Wi-Fi is disconnected. Readings will run locally only.', 'warn');
    }

    setTimeout(() => {
      runSimulationTick();
    }, 350);

    timerRef.current = setInterval(() => {
      runSimulationTick();
    }, sampleIntervalMs);
  }, [placedComponents, wifiStatus, ipAddress, sampleIntervalMs, appendLog, runSimulationTick]);

  const stopExperiment = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setExperimentStatus('stopped');
    appendLog('Experiment stopped. Periodic sampling paused.', 'warn');
  }, [appendLog]);

  const resetExperiment = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setExperimentStatus('idle');
    setTargetTemp(29.4);
    setTargetHumidity(62);
    setTargetSoilMoisture(42);
    setDryThreshold(35);
    setCurrentTemp(29.4);
    setCurrentHumidity(62.0);
    setCurrentSoilMoisture(42.0);
    setLightOn(false);
    setSensorHistory(INITIAL_SAMPLE_DATA);
    setUploadCount(0);
    setLastUploadTime('Not uploaded yet');
    setCloudStatus('idle');
    setCloudError('');
    setWiringVerified(null);
    setSerialLogs([
      { id: 1, time: formatTimeMs(), level: 'info', text: 'System reset. Press START EXPERIMENT to begin.' },
    ]);
  }, []);

  useEffect(() => {
    if (experimentStatus === 'running') {
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        runSimulationTick();
      }, sampleIntervalMs);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [sampleIntervalMs, experimentStatus, runSimulationTick]);

  useEffect(() => {
    if (activeTab === 'cloud') {
      setCompletedSteps((s) => ({ ...s, 10: true }));
    }
  }, [activeTab]);

  useEffect(() => {
    if (!realisticNoise || experimentStatus !== 'running') {
      setCurrentTemp(Number(targetTemp.toFixed(1)));
    }
  }, [targetTemp, realisticNoise, experimentStatus]);

  useEffect(() => {
    if (!realisticNoise || experimentStatus !== 'running') {
      setCurrentHumidity(Number(targetHumidity.toFixed(1)));
    }
  }, [targetHumidity, realisticNoise, experimentStatus]);

  useEffect(() => {
    if (!realisticNoise || experimentStatus !== 'running') {
      setCurrentSoilMoisture(Number(targetSoilMoisture.toFixed(1)));
    }
  }, [targetSoilMoisture, realisticNoise, experimentStatus]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (wifiTimerRef.current) clearTimeout(wifiTimerRef.current);
    };
  }, []);

  const toggleManualStep = useCallback((stepId) => {
    setCompletedSteps((prev) => ({ ...prev, [stepId]: !prev[stepId] }));
  }, []);

  const completedCount = EXPERIMENT_STEPS.filter((s) => completedSteps[s.id]).length;

  const value = {
    activeTab,
    setActiveTab,
    placedComponents,
    toggleComponent,
    selectedComponentId,
    setSelectedComponentId,
    wiringVerified,
    verifyWiring,
    experimentStatus,
    startExperiment,
    stopExperiment,
    resetExperiment,
    sampleIntervalMs,
    setSampleIntervalMs,
    targetTemp,
    setTargetTemp,
    targetHumidity,
    setTargetHumidity,
    targetSoilMoisture,
    setTargetSoilMoisture,
    dryThreshold,
    setDryThreshold,
    realisticNoise,
    setRealisticNoise,
    currentTemp,
    currentHumidity,
    currentSoilMoisture,
    isSoilDry,
    lightOn,
    toggleLight,
    blynkConfig,
    setBlynkConfig,
    wifiSsid,
    setWifiSsid,
    wifiStatus,
    wifiSignal,
    setWifiSignal,
    ipAddress,
    toggleWifi,
    cloudMode,
    setCloudMode,
    tsChannelId,
    setTsChannelId,
    tsWriteApiKey,
    setTsWriteApiKey,
    cloudStatus,
    cloudError,
    lastUploadTime,
    uploadCount,
    lastEntryId,
    uploadToThingSpeak,
    sensorHistory,
    clearGraphData,
    serialLogs,
    appendLog,
    clearLogs,
    completedSteps,
    toggleManualStep,
    completedCount,
  };

  return <LabContext.Provider value={value}>{children}</LabContext.Provider>;
}

export function useLab() {
  const ctx = useContext(LabContext);
  if (!ctx) throw new Error('useLab must be used inside LabProvider');
  return ctx;
}
