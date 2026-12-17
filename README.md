# Virtual IoT Engineering Laboratory

Interactive, beginner-friendly Virtual IoT Laboratory built with **React + Vite + Recharts + Lucide Icons**.

It combines:
1. **IoT-Based Light Control via Mobile App**: Simulates **ESP8266 NodeMCU + Blynk IoT Mobile App (iOS Switch on V0 / Pin D1) + 5V Relay Module + Demo LED with 220Ω Resistor** for bidirectional wireless load control.
2. **Environmental Monitoring System**: Simulates **ESP32 DevKit + DHT11 Sensor (`VCC→3V3`, `GND→GND`, `DATA→GPIO 15`) + Wi-Fi + ThingSpeak Cloud Monitoring** with live graphs, Arduino-style Serial Monitor, Step-by-Step Experiment Guide, Beginner Learning Modules, and Printable/Exportable Lab Report.

---

## How to Run in VS Code

1. Open this folder in **Visual Studio Code**:
   - File → Open Folder → select `IOT LIGHT CONTROL VIA MOBILE APP`
   - Or from terminal: `code .`
2. Open the VS Code Integrated Terminal (`Ctrl + ~`) and install dependencies (already done if `node_modules` exists):
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the local URL shown in terminal (usually `http://localhost:5173`).

---

## Optional: Real ThingSpeak Cloud Integration (Safe Backend Proxy)

The lab works out-of-the-box in **Simulation Mode** with no API keys required.

To upload real data to ThingSpeak safely without exposing your Write API Key in frontend JavaScript:
1. Copy `.env.example` to `.env`:
   ```bash
   copy .env.example .env
   ```
2. Add your `THINGSPEAK_CHANNEL_ID` and `THINGSPEAK_WRITE_API_KEY` inside `.env` (already listed in `.gitignore`).
3. Start the proxy server in a second terminal:
   ```bash
   npm run proxy
   ```
4. In the web app **Settings** tab, select **Real ThingSpeak API (Safe Local Backend Proxy)** and set the sampling interval to **16 seconds** (ThingSpeak free-tier limit).

---

## How to Push This Project to GitHub

*(Note: If `git` is not installed yet on Windows, install Git from https://git-scm.com/downloads first, or use VS Code's Source Control tab after installing Git.)*

```bash
git init
git add .
git commit -m "Initial commit: Virtual IoT Laboratory (Light Control & Climate Monitoring)"
git branch -M main
git remote add origin https://github.com/<YOUR-USERNAME>/<YOUR-REPO-NAME>.git
git push -u origin main
```

Once pushed, your GitHub repository link will be:
`https://github.com/<YOUR-USERNAME>/<YOUR-REPO-NAME>`
