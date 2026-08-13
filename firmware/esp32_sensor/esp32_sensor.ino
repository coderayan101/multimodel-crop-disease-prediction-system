/*
 * ESP32 IoT Sensor Unit - Multimodal Crop Disease Prediction
 *
 * Hardware:
 *   - ESP32 DevKit V1
 *   - DHT22 (AM2302) — Temperature & Humidity
 *   - Capacitive Soil Moisture Sensor v1.2
 *   - SSD1306 0.96" 128x64 I2C OLED Display
 *   - Built-in LED for status indication
 *
 * Wiring:
 *   DHT22:
 *     VCC  -> 3.3V
 *     GND  -> GND
 *     DATA -> GPIO 4 (internal pull-up enabled in code)
 *
 *   Soil Moisture Sensor:
 *     VCC  -> 3.3V
 *     GND  -> GND
 *     AOUT -> GPIO 34 (ADC1_CH6, analog input)
 *
 *   SSD1306 OLED:
 *     VCC  -> 3.3V
 *     GND  -> GND
 *     SDA  -> GPIO 21
 *     SCL/SCK -> GPIO 22
 *
 *   Built-in LED: GPIO 2
 *
 * Behavior:
 *   1. Connects to Wi-Fi on boot
 *   2. Every 5 seconds, reads DHT22 + soil moisture
 *   3. HTTP POSTs JSON to Flask server at /sensor
 *   4. OLED cycles every 2 seconds between:
 *      - Sensor readings page (T, H, M)
 *      - Network status page (WiFi, IP, server)
 *      - Title/branding page
 *   5. LED blinks once on successful send, rapid blink on error
 *
 * Libraries required:
 *   - DHT sensor library by Adafruit
 *   - Adafruit Unified Sensor
 *   - Adafruit SSD1306
 *   - Adafruit GFX Library
 */

#include <WiFi.h>
#include <HTTPClient.h>
#include <DHT.h>
#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>

// =====================================================================
// CONFIGURATION
// =====================================================================
const char* WIFI_SSID     = "OnePlus Nord CE4";
const char* WIFI_PASSWORD = "12345678";
const char* SERVER_IP     = "10.82.224.187";
const int   SERVER_PORT   = 5000;

// =====================================================================
// PIN CONFIGURATION
// =====================================================================
#define DHT_PIN           4       // DHT22 data pin
#define DHT_TYPE          DHT22
#define SOIL_PIN          34      // Soil moisture analog input (ADC1)
#define LED_PIN           2       // Built-in LED
#define I2C_SDA           21      // OLED SDA
#define I2C_SCL           22      // OLED SCL/SCK

// =====================================================================
// OLED CONFIGURATION
// =====================================================================
#define OLED_WIDTH        128
#define OLED_HEIGHT       64
#define OLED_RESET        -1      // No reset pin (shared with ESP32 reset)
#define OLED_ADDRESS      0x3C    // Most SSD1306 modules use 0x3C
                                  // (some use 0x3D - try both if 0x3C fails)

Adafruit_SSD1306 display(OLED_WIDTH, OLED_HEIGHT, &Wire, OLED_RESET);

// =====================================================================
// TIMING
// =====================================================================
const unsigned long SEND_INTERVAL_MS    = 5000;  // POST every 5 seconds
const unsigned long DISPLAY_CYCLE_MS    = 2500;  // Rotate OLED page every 2.5s

// =====================================================================
// SOIL MOISTURE CALIBRATION
// =====================================================================
const int AIR_VALUE   = 3370;
const int WATER_VALUE = 1120;

// =====================================================================
// GLOBALS
// =====================================================================
DHT dht(DHT_PIN, DHT_TYPE);

unsigned long lastSendTime    = 0;
unsigned long lastDisplayTime = 0;
String serverUrl;

// Latest sensor values (cached for display)
float lastTemp    = 0.0;
float lastHumid   = 0.0;
float lastSoil    = 0.0;
int   lastHttpCode = 0;
bool  hasSensorData = false;

// Display rotation state (0..2)
int displayPage = 0;

// =====================================================================
// SETUP
// =====================================================================
void setup() {
  Serial.begin(115200);
  delay(1000);

  Serial.println();
  Serial.println("========================================");
  Serial.println(" ESP32 IoT Sensor Unit");
  Serial.println(" Multimodal Crop Disease Prediction");
  Serial.println("========================================");

  // LED
  pinMode(LED_PIN, OUTPUT);
  digitalWrite(LED_PIN, LOW);

  // ----- OLED initialization -----
  Wire.begin(I2C_SDA, I2C_SCL);
  if (!display.begin(SSD1306_SWITCHCAPVCC, OLED_ADDRESS)) {
    Serial.println("[oled] FAILED to init at 0x3C, trying 0x3D...");
    if (!display.begin(SSD1306_SWITCHCAPVCC, 0x3D)) {
      Serial.println("[oled] FAILED to init - check wiring/address");
      // Continue without OLED rather than freezing
    }
  } else {
    Serial.println("[oled] Initialized at 0x3C");
  }
  showSplashScreen();
  delay(2000);

  // ----- DHT22 -----
  pinMode(DHT_PIN, INPUT_PULLUP);
  dht.begin();
  Serial.println("[sensor] DHT22 initialized on GPIO " + String(DHT_PIN));

  // ----- Soil moisture -----
  Serial.println("[sensor] Soil moisture on GPIO " + String(SOIL_PIN));

  // ----- Build server URL -----
  serverUrl = "http://" + String(SERVER_IP) + ":" + String(SERVER_PORT) + "/sensor";
  Serial.println("[server] Target: " + serverUrl);

  // ----- Connect Wi-Fi -----
  showWifiConnectingScreen();
  connectWiFi();
}

// =====================================================================
// MAIN LOOP
// =====================================================================
void loop() {
  // Reconnect Wi-Fi if dropped
  if (WiFi.status() != WL_CONNECTED) {
    Serial.println("[wifi] Connection lost, reconnecting...");
    showWifiConnectingScreen();
    connectWiFi();
  }

  unsigned long now = millis();

  // Send sensor data at fixed interval
  if (now - lastSendTime >= SEND_INTERVAL_MS) {
    lastSendTime = now;
    readAndSend();
  }

  // Rotate OLED display page
  if (now - lastDisplayTime >= DISPLAY_CYCLE_MS) {
    lastDisplayTime = now;
    displayPage = (displayPage + 1) % 3;
    refreshDisplay();
  }
}

// =====================================================================
// WI-FI CONNECTION
// =====================================================================
void connectWiFi() {
  Serial.print("[wifi] Connecting to " + String(WIFI_SSID));
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);

  int attempts = 0;
  while (WiFi.status() != WL_CONNECTED && attempts < 30) {
    delay(500);
    Serial.print(".");
    attempts++;
    digitalWrite(LED_PIN, !digitalRead(LED_PIN));
  }

  if (WiFi.status() == WL_CONNECTED) {
    digitalWrite(LED_PIN, LOW);
    Serial.println();
    Serial.println("[wifi] Connected!");
    Serial.println("[wifi] IP address: " + WiFi.localIP().toString());
    showWifiOkScreen();
    delay(1500);
  } else {
    Serial.println();
    Serial.println("[wifi] FAILED to connect. Will retry in loop.");
    showWifiFailScreen();
    delay(1500);
  }
}

// =====================================================================
// READ SENSORS AND POST TO SERVER
// =====================================================================
void readAndSend() {
  float temperature = dht.readTemperature();
  float humidity    = dht.readHumidity();

  if (isnan(temperature) || isnan(humidity)) {
    Serial.println("[sensor] DHT22 read failed! Check wiring.");
    lastHttpCode = -1;
    blinkError();
    return;
  }

  int soilRaw = analogRead(SOIL_PIN);
  float soilPercent = map(soilRaw, AIR_VALUE, WATER_VALUE, 0, 100);
  soilPercent = constrain(soilPercent, 0.0, 100.0);

  // cache for display
  lastTemp = temperature;
  lastHumid = humidity;
  lastSoil = soilPercent;
  hasSensorData = true;

  Serial.println("---------------------------");
  Serial.println("[sensor] Temperature: " + String(temperature, 1) + " C");
  Serial.println("[sensor] Humidity:    " + String(humidity, 1) + " %");
  Serial.println("[sensor] Soil raw:    " + String(soilRaw));
  Serial.println("[sensor] Soil %:      " + String(soilPercent, 1) + " %");

  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    http.begin(serverUrl);
    http.addHeader("Content-Type", "application/json");

    String jsonPayload = "{";
    jsonPayload += "\"temperature\":" + String(temperature, 2) + ",";
    jsonPayload += "\"humidity\":" + String(humidity, 2) + ",";
    jsonPayload += "\"soil_moisture\":" + String(soilPercent, 2);
    jsonPayload += "}";

    Serial.println("[http] POST " + serverUrl);
    int httpCode = http.POST(jsonPayload);
    lastHttpCode = httpCode;

    if (httpCode > 0) {
      Serial.println("[http] Response: " + String(httpCode));
      if (httpCode == 200) blinkSuccess();
      else blinkError();
    } else {
      Serial.println("[http] POST failed: " + http.errorToString(httpCode));
      blinkError();
    }
    http.end();
  } else {
    lastHttpCode = -2;
    blinkError();
  }

  // Refresh display immediately after fresh data
  refreshDisplay();
}

// =====================================================================
// LED FEEDBACK
// =====================================================================
void blinkSuccess() {
  digitalWrite(LED_PIN, HIGH);
  delay(200);
  digitalWrite(LED_PIN, LOW);
}

void blinkError() {
  for (int i = 0; i < 3; i++) {
    digitalWrite(LED_PIN, HIGH);
    delay(80);
    digitalWrite(LED_PIN, LOW);
    delay(80);
  }
}

// =====================================================================
// OLED SCREENS
// =====================================================================
void showSplashScreen() {
  display.clearDisplay();
  display.setTextColor(SSD1306_WHITE);

  display.setTextSize(2);
  display.setCursor(20, 8);
  display.println("CROP AI");

  display.setTextSize(1);
  display.setCursor(8, 32);
  display.println("Disease Predictor");
  display.setCursor(20, 44);
  display.println("IoT Sensor Unit");
  display.setCursor(35, 56);
  display.println("v1.0");

  display.display();
}

void showWifiConnectingScreen() {
  display.clearDisplay();
  display.setTextSize(1);
  display.setTextColor(SSD1306_WHITE);

  display.setCursor(0, 0);
  display.println("[ Wi-Fi ]");
  display.drawLine(0, 10, 128, 10, SSD1306_WHITE);

  display.setCursor(0, 20);
  display.println("Connecting to:");
  display.setCursor(0, 32);
  display.println(WIFI_SSID);

  display.setCursor(0, 50);
  display.println("Please wait...");

  display.display();
}

void showWifiOkScreen() {
  display.clearDisplay();
  display.setTextSize(1);
  display.setTextColor(SSD1306_WHITE);

  display.setCursor(0, 0);
  display.println("[ Wi-Fi OK ]");
  display.drawLine(0, 10, 128, 10, SSD1306_WHITE);

  display.setCursor(0, 20);
  display.println("Connected!");

  display.setCursor(0, 36);
  display.println("IP address:");
  display.setCursor(0, 48);
  display.println(WiFi.localIP().toString());

  display.display();
}

void showWifiFailScreen() {
  display.clearDisplay();
  display.setTextSize(1);
  display.setTextColor(SSD1306_WHITE);

  display.setCursor(0, 0);
  display.println("[ Wi-Fi FAIL ]");
  display.drawLine(0, 10, 128, 10, SSD1306_WHITE);
  display.setCursor(0, 20);
  display.println("Could not connect");
  display.setCursor(0, 36);
  display.println("Will retry...");

  display.display();
}

// Page 0: sensor readings
void showSensorPage() {
  display.clearDisplay();
  display.setTextColor(SSD1306_WHITE);

  // Header
  display.setTextSize(1);
  display.setCursor(0, 0);
  display.println("Sensor Readings");
  display.drawLine(0, 10, 128, 10, SSD1306_WHITE);

  if (!hasSensorData) {
    display.setCursor(0, 28);
    display.println("Waiting for first");
    display.setCursor(0, 40);
    display.println("reading...");
    display.display();
    return;
  }

  // Temperature
  display.setTextSize(1);
  display.setCursor(0, 16);
  display.print("Temp: ");
  display.setTextSize(1);
  display.print(lastTemp, 1);
  display.println(" C");

  // Humidity
  display.setCursor(0, 30);
  display.print("Humid: ");
  display.print(lastHumid, 1);
  display.println(" %");

  // Soil moisture
  display.setCursor(0, 44);
  display.print("Soil: ");
  display.print(lastSoil, 1);
  display.println(" %");

  // Soil moisture progress bar at the bottom
  int barWidth = (int)(lastSoil * 1.24);  // scale 0..100 -> 0..124 px
  display.drawRect(2, 56, 124, 6, SSD1306_WHITE);
  display.fillRect(3, 57, barWidth, 4, SSD1306_WHITE);

  display.display();
}

// Page 1: network status
void showNetworkPage() {
  display.clearDisplay();
  display.setTextColor(SSD1306_WHITE);

  display.setTextSize(1);
  display.setCursor(0, 0);
  display.println("Network Status");
  display.drawLine(0, 10, 128, 10, SSD1306_WHITE);

  // WiFi state
  display.setCursor(0, 16);
  display.print("WiFi:  ");
  if (WiFi.status() == WL_CONNECTED) {
    display.println("CONNECTED");
    display.setCursor(0, 28);
    display.print("IP: ");
    display.println(WiFi.localIP().toString());
  } else {
    display.println("DOWN");
    display.setCursor(0, 28);
    display.println("Reconnecting...");
  }

  // Server response
  display.setCursor(0, 44);
  display.print("Server: ");
  if (lastHttpCode == 200) {
    display.println("OK [200]");
  } else if (lastHttpCode > 0) {
    display.print("HTTP ");
    display.println(lastHttpCode);
  } else if (lastHttpCode == 0) {
    display.println("Idle");
  } else {
    display.println("FAILED");
  }

  display.setCursor(0, 56);
  display.print("Host: ");
  display.println(SERVER_IP);

  display.display();
}

// Page 2: title screen
void showTitlePage() {
  display.clearDisplay();
  display.setTextColor(SSD1306_WHITE);

  display.setTextSize(1);
  display.setCursor(0, 0);
  display.println("CROP DISEASE PREDICTOR");
  display.drawLine(0, 10, 128, 10, SSD1306_WHITE);

  display.setCursor(0, 16);
  display.println("Multimodal AI");
  display.setCursor(0, 28);
  display.println("Image + IoT Fusion");

  display.setCursor(0, 44);
  display.println("Adamas University");
  display.setCursor(0, 56);
  display.println("MCA Final Project");

  display.display();
}

void refreshDisplay() {
  switch (displayPage) {
    case 0: showSensorPage();  break;
    case 1: showNetworkPage(); break;
    case 2: showTitlePage();   break;
  }
}
