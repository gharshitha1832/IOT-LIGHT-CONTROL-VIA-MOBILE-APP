export const COMPONENTS_CATALOG = [
  {
    id: 'esp32',
    name: 'ESP32 DevKit V1',
    shortName: 'ESP32',
    category: 'Microcontroller (Climate)',
    voltage: '3.3V Logic / 5V USB',
    purpose: 'Dual-core Wi-Fi + Bluetooth microcontroller that reads the DHT11 temperature & humidity sensor and uploads telemetry to ThingSpeak.',
    description:
      'The ESP32 is a low-cost, energy-efficient microcontroller with integrated 2.4 GHz Wi-Fi. In this lab it polls DHT11 via GPIO 15 and transmits data packets over HTTP.',
    pins: [
      { pin: '3V3', role: 'Power Output (3.3V)', connectedTo: 'DHT11 VCC' },
      { pin: 'GND', role: 'Ground Reference', connectedTo: 'DHT11 GND' },
      { pin: 'GPIO 15', role: 'Digital I/O (1-Wire Data)', connectedTo: 'DHT11 DATA' },
      { pin: 'EN / BOOT', role: 'Reset & Flash Mode Buttons', connectedTo: 'Internal' },
    ],
  },
  {
    id: 'dht11',
    name: 'DHT11 Temp & Humidity Sensor',
    shortName: 'DHT11',
    category: 'Climate Sensor',
    voltage: '3.3V – 5.5V',
    purpose: 'Measures ambient temperature (0–50°C) and relative humidity (20–90%) and sends calibrated digital signals to ESP32.',
    description:
      'Contains a capacitive humidity sensing element and an NTC thermistor coupled to an 8-bit chip that outputs single-wire serial data.',
    pins: [
      { pin: 'VCC (+)', role: 'Power Supply', connectedTo: 'ESP32 3V3' },
      { pin: 'DATA (OUT)', role: 'Digital Single-Wire Signal', connectedTo: 'ESP32 GPIO 15' },
      { pin: 'GND (-)', role: 'Ground', connectedTo: 'ESP32 GND' },
    ],
  },
  {
    id: 'arduino_uno',
    name: 'Arduino Uno R3',
    shortName: 'Arduino Uno R3',
    category: 'Microcontroller (Soil)',
    voltage: '5V Logic / 7–12V VIN',
    purpose: 'Reads analog soil moisture from pin A0, drives Red/Green alert LEDs, and sends AT commands to ESP8266 ESP-01 for ThingSpeak uploads.',
    description:
      'ATmega328P board with 10-bit ADC (A0) for reading analog soil moisture probes and SoftwareSerial (D2/D3) for communicating with the ESP-01 Wi-Fi module.',
    pins: [
      { pin: '5V / GND', role: 'Sensor & LED Power Rail', connectedTo: 'Soil Sensor VCC / GND' },
      { pin: 'A0', role: 'Analog Input (0–1023)', connectedTo: 'Soil Sensor A0' },
      { pin: 'D2 (RX) / D3 (TX)', role: 'SoftwareSerial UART', connectedTo: 'Logic Level Converter ↔ ESP-01' },
      { pin: 'D8 / D9', role: 'Digital Output Alert Pins', connectedTo: 'Red LED (D8) & Green LED (D9)' },
    ],
  },
  {
    id: 'soil_sensor',
    name: 'Soil Moisture Sensor (Analog A0)',
    shortName: 'Soil Sensor',
    category: 'Soil Probe',
    voltage: '3.3V – 5V',
    purpose: 'Measures volumetric water content in soil by sensing resistance between two conductive probes.',
    description:
      'Wet soil conducts electricity easily (higher moisture %), whereas dry soil resists current (low moisture % → triggers Red LED + Buzzer alert).',
    pins: [
      { pin: 'VCC', role: '5V Power Supply', connectedTo: 'Arduino Uno 5V' },
      { pin: 'GND', role: 'Ground', connectedTo: 'Arduino Uno GND' },
      { pin: 'A0', role: 'Analog Moisture Signal', connectedTo: 'Arduino Uno A0' },
    ],
  },
  {
    id: 'esp01',
    name: 'ESP8266 ESP-01 Wi-Fi Module',
    shortName: 'ESP-01 Wi-Fi',
    category: 'AT Command Wi-Fi',
    voltage: '3.3V ONLY (Strict)',
    purpose: 'Adds Wi-Fi connectivity to Arduino Uno R3 using serial AT commands (AT+CWJAP, AT+CIPSTART, AT+CIPSEND) to update ThingSpeak.',
    description:
      'Because ESP-01 uses 3.3V UART logic and Arduino Uno uses 5V UART logic, a Bi-Directional Logic Level Converter is required between TX/RX pins.',
    pins: [
      { pin: 'VCC / CH_PD', role: '3.3V Supply & Chip Enable', connectedTo: '3.3V Regulated Rail' },
      { pin: 'GND', role: 'Common Ground', connectedTo: 'Arduino GND' },
      { pin: 'TX', role: '3.3V Serial Transmit', connectedTo: 'Level Converter → Arduino RX (D2)' },
      { pin: 'RX', role: '3.3V Serial Receive', connectedTo: 'Level Converter ← Arduino TX (D3)' },
    ],
  },
  {
    id: 'logic_converter',
    name: 'Logic Level Converter (5V ↔ 3.3V)',
    shortName: 'Level Shifter',
    category: 'Signal Protection',
    voltage: 'HV: 5V / LV: 3.3V',
    purpose: 'Safely steps down Arduino Uno 5V TX signals to 3.3V for ESP-01 RX, preventing permanent damage to the ESP-01 chip.',
    description:
      '4-channel bidirectional MOSFET level shifter connecting HV (Arduino 5V side) and LV (ESP-01 3.3V side).',
    pins: [
      { pin: 'HV / GND', role: '5V Reference Side', connectedTo: 'Arduino 5V & TX/RX' },
      { pin: 'LV / GND', role: '3.3V Reference Side', connectedTo: 'ESP-01 3.3V & RX/TX' },
    ],
  },
  {
    id: 'soil_alerts',
    name: 'Red & Green LEDs + 220Ω + Buzzer',
    shortName: 'Alert LEDs/Buzzer',
    category: 'Soil Alert Indicator',
    voltage: '5V via 220Ω Resistor',
    purpose: 'Green LED glows when soil moisture is healthy; Red LED and Buzzer alert immediately when soil is too dry for irrigation.',
    description:
      'Each LED anode (+) connects through a 220Ω current-limiting resistor to Arduino D8 (Red) and D9 (Green), with cathodes (-) to GND.',
    pins: [
      { pin: 'Red LED (+) + 220Ω', role: 'Dry Soil Alert', connectedTo: 'Arduino Pin D8' },
      { pin: 'Green LED (+) + 220Ω', role: 'Optimal Soil Status', connectedTo: 'Arduino Pin D9' },
      { pin: 'Cathodes (-)', role: 'Common Ground', connectedTo: 'Breadboard GND' },
    ],
  },
  {
    id: 'esp8266',
    name: 'ESP8266 NodeMCU',
    shortName: 'ESP8266 NodeMCU',
    category: 'Microcontroller (Light)',
    voltage: '3.3V Logic / 5V VIN',
    purpose: 'Wi-Fi SoC that connects to Blynk IoT Cloud and drives pin D1 (GPIO 5) to switch the Relay and Demo LED wirelessly from a mobile app.',
    description:
      'Used for the IoT Light Control via Mobile App module. Reacts instantly when you tap the V0/D1 Switch widget on iOS/Android.',
    pins: [
      { pin: 'D1 (GPIO 5)', role: 'Digital Output Pin', connectedTo: '220Ω Resistor -> LED (+) & Relay IN' },
      { pin: 'VIN (5V)', role: '5V Supply Output', connectedTo: '5V Relay VCC' },
      { pin: 'GND', role: 'Common Ground', connectedTo: 'LED Cathode (-) & Relay GND' },
    ],
  },
  {
    id: 'relay',
    name: '5V Single-Channel Relay Module',
    shortName: '5V Relay',
    category: 'Actuator',
    voltage: '5V Coil / 250V AC Contact',
    purpose: 'Electromechanical switch that isolates low-voltage microcontroller pins from high-voltage AC lamps or irrigation pumps.',
    description:
      'When pin D1 sends a control signal to Relay IN, an internal electromagnet closes the Normally Open (NO) contact to power the connected appliance.',
    pins: [
      { pin: 'IN', role: 'Trigger Control Input', connectedTo: 'ESP8266 D1 (GPIO 5)' },
      { pin: 'VCC', role: '5V Coil Power', connectedTo: 'ESP8266 VIN (5V)' },
      { pin: 'GND', role: 'Ground', connectedTo: 'ESP8266 GND' },
      { pin: 'COM / NO', role: 'Load Switch Terminals', connectedTo: 'AC Light Bulb Circuit' },
    ],
  },
  {
    id: 'led',
    name: 'Demo LED + 220Ω Resistor',
    shortName: 'Demo LED + 220Ω',
    category: 'Indicator / Demo Load',
    voltage: '2.0V Forward / 220Ω Limit',
    purpose: 'Safe low-voltage visual load for demonstrating Blynk mobile light control on the breadboard before wiring a real AC bulb.',
    description:
      'The 220Ω resistor limits current (~6–10 mA) to protect both the GPIO pin and the LED.',
    pins: [
      { pin: 'Anode (+)', role: 'Positive Leg (via 220Ω Resistor)', connectedTo: 'ESP8266 D1' },
      { pin: 'Cathode (-)', role: 'Negative Leg (Flat Edge)', connectedTo: 'Breadboard GND Rail' },
    ],
  },
  {
    id: 'breadboard',
    name: '830-Point Solderless Breadboard',
    shortName: 'Breadboard',
    category: 'Prototyping Base',
    voltage: 'Passive Bus',
    purpose: 'Connects sensors, resistors, LEDs, logic level shifter, and jumper wires cleanly without soldering.',
    description:
      'Top and bottom horizontal rails distribute power (+) and ground (-), while vertical terminal strips connect component legs.',
    pins: [
      { pin: '+ Rail', role: 'Power Distribution Bus', connectedTo: '3.3V / 5V Supply' },
      { pin: '- Rail', role: 'Ground Bus', connectedTo: 'GND' },
      { pin: 'Tie Points (a–j)', role: '5-Pin Connected Columns', connectedTo: 'DHT11, LEDs, Level Shifter' },
    ],
  },
  {
    id: 'wires',
    name: 'Male-to-Male & Male-to-Female Jumper Wires',
    shortName: 'Jumper Wires',
    category: 'Interconnect',
    voltage: 'Signal & Power',
    purpose: 'Routes power, ground, sensor data, UART AT lines, and relay trigger signals between boards and breadboard.',
    description:
      'Color-coded convention: Red for VCC, Black/Slate for GND, Cyan for DHT11 DATA, Emerald/Orange for Soil & UART TX/RX.',
    pins: [
      { pin: 'Red Wire', role: 'VCC (3V3 / 5V)', connectedTo: 'DHT11 VCC → ESP32 3V3' },
      { pin: 'Black Wire', role: 'GND', connectedTo: 'DHT11 GND → ESP32 GND' },
      { pin: 'Cyan Wire', role: 'GPIO Signal', connectedTo: 'DHT11 DATA → ESP32 GPIO 15' },
      { pin: 'Green/Violet', role: 'Soil & UART AT Lines', connectedTo: 'Soil A0 & ESP-01 TX/RX' },
    ],
  },
];

export const WIRING_CONNECTIONS = [
  {
    id: 'w1',
    from: 'DHT11 VCC',
    to: 'ESP32 3V3',
    color: '#ef4444',
    signal: '3.3V Power',
    requiredComponents: ['esp32', 'dht11', 'wires'],
    circuit: 'Climate Monitor',
  },
  {
    id: 'w2',
    from: 'DHT11 GND',
    to: 'ESP32 GND',
    color: '#94a3b8',
    signal: 'Ground (0V)',
    requiredComponents: ['esp32', 'dht11', 'wires'],
    circuit: 'Climate Monitor',
  },
  {
    id: 'w3',
    from: 'DHT11 DATA',
    to: 'ESP32 GPIO 15',
    color: '#22d3ee',
    signal: '1-Wire Digital Sensor Data',
    requiredComponents: ['esp32', 'dht11', 'wires'],
    circuit: 'Climate Monitor',
  },
  {
    id: 'w4',
    from: 'Soil Sensor VCC / GND / A0',
    to: 'Arduino Uno 5V / GND / A0',
    color: '#10b981',
    signal: 'Analog Soil Moisture (0–1023)',
    requiredComponents: ['arduino_uno', 'soil_sensor', 'wires'],
    circuit: 'Soil Moisture (AT)',
  },
  {
    id: 'w5',
    from: 'ESP-01 TX & RX',
    to: 'Logic Level Converter → Arduino RX(D2) & TX(D3)',
    color: '#38bdf8',
    signal: '3.3V↔5V AT Command UART',
    requiredComponents: ['arduino_uno', 'esp01', 'logic_converter', 'wires'],
    circuit: 'Soil Moisture (AT)',
  },
  {
    id: 'w6',
    from: 'Arduino D8 (Red+220Ω) & D9 (Green+220Ω)',
    to: 'Breadboard Alert LEDs & Buzzer → GND',
    color: '#f43f5e',
    signal: 'Dry / Optimal Irrigation Indicators',
    requiredComponents: ['arduino_uno', 'soil_alerts', 'breadboard', 'wires'],
    circuit: 'Soil Moisture (AT)',
  },
  {
    id: 'w7',
    from: 'ESP8266 D1 (GPIO 5)',
    to: '220Ω Resistor → LED (+) & 5V Relay IN',
    color: '#f59e0b',
    signal: 'Blynk Digital Light Control',
    requiredComponents: ['esp8266', 'led', 'relay', 'breadboard', 'wires'],
    circuit: 'Light Control',
  },
];

export const ARDUINO_SOIL_CODE = `// IoT Smart Soil Moisture Monitor (Arduino Uno R3 + ESP8266 ESP-01 + ThingSpeak)
#include <SoftwareSerial.h>

SoftwareSerial esp01(2, 3); // Arduino RX = D2 (from ESP-01 TX), TX = D3 (via Level Shifter to ESP-01 RX)

const int SOIL_PIN  = A0;
const int RED_LED   = 8;  // Dry Alert LED (+ 220 Ohm resistor)
const int GREEN_LED = 9;  // Optimal Moisture LED (+ 220 Ohm resistor)
const int DRY_THRESHOLD = 35; // Alert when moisture < 35%

const char* WIFI_SSID = "YOUR_WIFI_SSID";
const char* WIFI_PASS = "YOUR_WIFI_PASSWORD";
const char* THINGSPEAK_KEY = "YOUR_THINGSPEAK_WRITE_API_KEY";

void sendAT(String cmd, int waitMs = 1000) {
  esp01.println(cmd);
  delay(waitMs);
}

void setup() {
  Serial.begin(9600);
  esp01.begin(9600);
  pinMode(RED_LED, OUTPUT);
  pinMode(GREEN_LED, OUTPUT);

  sendAT("AT", 1000);
  sendAT("AT+CWMODE=1", 1000);
  sendAT(String("AT+CWJAP=\\"") + WIFI_SSID + "\\",\\"" + WIFI_PASS + "\\"", 4000);
}

void loop() {
  int rawValue = analogRead(SOIL_PIN); // 1023 = Dry air, ~300 = Wet soil
  int moisturePct = map(constrain(rawValue, 300, 1023), 1023, 300, 0, 100);

  if (moisturePct < DRY_THRESHOLD) {
    digitalWrite(RED_LED, HIGH);
    digitalWrite(GREEN_LED, LOW);
    Serial.println("ALERT: Soil too dry! Irrigation needed.");
  } else {
    digitalWrite(RED_LED, LOW);
    digitalWrite(GREEN_LED, HIGH);
    Serial.println("Soil moisture optimal.");
  }

  String httpReq = String("GET /update?api_key=") + THINGSPEAK_KEY + "&field4=" + moisturePct + "\\r\\n";
  sendAT("AT+CIPSTART=\\"TCP\\",\\"api.thingspeak.com\\",80", 1500);
  sendAT("AT+CIPSEND=" + String(httpReq.length()), 500);
  esp01.print(httpReq);
  delay(16000); // ThingSpeak 15s minimum rate limit
}`;

export const EXPERIMENT_STEPS = [
  {
    id: 1,
    title: 'Add ESP32, ESP8266 & Arduino Uno R3 to the virtual workspace',
    detail: 'Ensure the ESP32 DevKit, ESP8266 NodeMCU, and Arduino Uno R3 + ESP-01 are placed on the bench.',
  },
  {
    id: 2,
    title: 'Add DHT11, Soil Moisture Sensor, Logic Converter, Relay & LEDs',
    detail: 'Place the DHT11, Soil Sensor, Logic Level Converter, Red/Green Alert LEDs (220Ω), 5V Relay, and Demo LED from the Component Panel.',
  },
  {
    id: 3,
    title: 'Connect the sensors & loads to the microcontrollers',
    detail: 'Verify DHT11 (VCC→3V3, GND→GND, DATA→GPIO15), Soil Sensor (A0→Arduino A0), ESP-01 TX/RX via Logic Converter, and ESP8266 D1→LED/Relay.',
  },
  {
    id: 4,
    title: 'Verify the pin connections',
    detail: 'Click "Verify Wiring" in the Virtual Lab or Circuit view to confirm all circuit paths are complete.',
  },
  {
    id: 5,
    title: 'Configure simulated Wi-Fi',
    detail: 'Open the Wi-Fi panel and ensure the simulated network (SSID & signal) is Connected.',
  },
  {
    id: 6,
    title: 'Start the experiment',
    detail: 'Click START EXPERIMENT to power up the firmware loop, AT commands, and live sensor sampling.',
  },
  {
    id: 7,
    title: 'Observe Soil Moisture Alerts & LIGHT CONTROL VIA MOBILE APP',
    detail: 'Adjust Soil Moisture below 35% to trigger the Red LED & Buzzer irrigation alert, and toggle the Blynk iOS Switch (V0/D1) to control the Relay & Demo LED.',
  },
  {
    id: 8,
    title: 'Observe serial-monitor output',
    detail: 'Watch the Arduino IDE Serial Monitor print DHT11 values, ESP-01 AT commands, Wi-Fi IP, and Blynk switch events with timestamps.',
  },
  {
    id: 9,
    title: 'Connect to ThingSpeak',
    detail: 'Open Cloud Dashboard (or Settings for an optional real Channel ID & Write API Key) and confirm cloud uploads succeed.',
  },
  {
    id: 10,
    title: 'View cloud graphs',
    detail: 'Inspect the live Temperature, Humidity, and Soil Moisture vs Time graphs, min/max/avg metrics, and export your lab report.',
  },
];

export const BLYNK_SETUP_STEPS = [
  'Register at https://blynk.cloud (Blynk IoT) and create a New Template (Hardware: ESP8266, Connection: Wi-Fi).',
  'Open Datastreams → New Datastream → Virtual Pin V0 (or Digital Pin D1), Data Type: Integer (0/1).',
  'Create a New Device from that Template and copy the generated BLYNK_AUTH_TOKEN.',
  'Download the Blynk IoT app on iOS/Android, log in, and open your Device Dashboard.',
  'Add a Button Widget, assign it to Datastream V0 (Pin D1), and set Mode to Switch.',
];

export const LEARN_TOPICS = [
  {
    id: 'iot',
    title: 'What is IoT (Internet of Things)?',
    badge: 'Foundation',
    summary:
      'IoT connects everyday physical objects—like soil sensors, lights, and weather monitors—to the internet so you can monitor and control them from anywhere.',
    example: 'Checking garden soil moisture on ThingSpeak and triggering irrigation or lights remotely from your phone.',
  },
  {
    id: 'esp32',
    title: 'What are ESP32, ESP8266 & Arduino Uno R3?',
    badge: 'Microcontrollers',
    summary:
      'Arduino Uno R3 is a 5V microcontroller great for analog sensors (like Soil Moisture on A0) and pairs with ESP-01 via AT commands + a Logic Level Converter. ESP32 and ESP8266 NodeMCU have built-in Wi-Fi for ThingSpeak & Blynk.',
    example: 'ESP32 reads GPIO 15 from DHT11; Arduino reads A0 soil moisture; ESP8266 switches pin D1.',
  },
  {
    id: 'dht11',
    title: 'What are DHT11 & Soil Moisture Sensors?',
    badge: 'Sensors',
    summary:
      'DHT11 measures air temperature and relative humidity digitally on one pin. A Soil Moisture Sensor measures water content in soil via an analog voltage on pin A0.',
    example: 'Dry soil produces low moisture % (<35%), lighting the Red LED alert; healthy moisture lights the Green LED.',
  },
  {
    id: 'temperature',
    title: 'What is Temperature?',
    badge: 'Measurement',
    summary:
      'Temperature measures how hot or cold the air is, recorded in degrees Celsius (°C). Monitoring it helps protect crops, electronics, and indoor comfort.',
    example: '25°C is comfortable room temperature; 35°C+ indicates warm conditions.',
  },
  {
    id: 'humidity',
    title: 'What is Humidity & Soil Moisture?',
    badge: 'Measurement',
    summary:
      'Relative humidity (%) measures water vapor in the air, while Soil Moisture (%) tracks water available to plant roots for smart irrigation decisions.',
    example: 'Watching soil moisture drop below 35% tells a farmer or automated relay pump when to water.',
  },
  {
    id: 'wifi',
    title: 'What is Wi-Fi & AT Commands (ESP-01)?',
    badge: 'Connectivity',
    summary:
      'Wi-Fi connects boards wirelessly to your router. When Arduino Uno uses an external ESP-01 module, it sends text instructions called AT commands (like AT+CWJAP and AT+CIPSTART) over TX/RX pins through a 5V↔3.3V logic level converter.',
    example: 'Without Wi-Fi connected, sensor packets cannot reach ThingSpeak and Blynk cannot reach the relay.',
  },
  {
    id: 'thingspeak',
    title: 'What are ThingSpeak & Blynk IoT?',
    badge: 'Cloud Platforms',
    summary:
      'ThingSpeak stores and graphs time-series sensor data (Temperature, Humidity, Soil Moisture) using Channels & API Keys. Blynk IoT provides mobile buttons for bidirectional control.',
    example: 'ThingSpeak logs trends for irrigation decisions; Blynk gives you the iOS Switch widget for D1/V0.',
  },
  {
    id: 'relay',
    title: 'What are the 5V Relay, 220Ω Resistor & Level Converter?',
    badge: 'Hardware Safety',
    summary:
      'A 220Ω resistor protects LEDs from excess current. A Logic Level Converter protects 3.3V ESP-01 RX from 5V Arduino TX. A 5V Relay safely isolates high-voltage AC lights or water pumps.',
    example: 'Always test LEDs with 220Ω resistors and level-shift 5V UART before powering real loads.',
  },
];

export const INITIAL_SAMPLE_DATA = [
  { time: '10:00:00', temp: 28.6, humidity: 60.2, soilMoisture: 48.0, lightOn: false },
  { time: '10:00:02', temp: 28.9, humidity: 61.0, soilMoisture: 45.5, lightOn: false },
  { time: '10:00:04', temp: 29.1, humidity: 61.5, soilMoisture: 43.0, lightOn: true },
  { time: '10:00:06', temp: 29.4, humidity: 62.0, soilMoisture: 42.0, lightOn: true },
];
