#ifdef ESP32
  #include <esp_wifi.h>
  #include <WiFi.h>
  #include <ESPmDNS.h>
  #include <Update.h>
#elif defined(ESP8266)
  #include <ESP8266WiFi.h>
  #include <ESP8266mDNS.h>
#endif

#include <Preferences.h>
#include "aWOT.h"
#include "StaticFiles.h"
#include "Ultradrive.h"
#include "config.h"

Preferences preferences;
WiFiServer httpServer(80);

#ifdef ESP32
  HardwareSerial UltradriveSerial(2);
  Ultradrive deviceManager(&UltradriveSerial, RTS_PIN, CTS_PIN);
  #define DEBUG_SERIAL Serial
  #define ULTRADRIVE_SERIAL UltradriveSerial
#elif defined(ESP8266)
  // On ESP8266, due to resource constraints, Serial is used for Ultradrive communication 
  // so Serial1 is used for logging/debug output to avoid conflicts.
  Ultradrive deviceManager(&Serial, RTS_PIN, CTS_PIN);
  #define DEBUG_SERIAL Serial1
  #define ULTRADRIVE_SERIAL Serial
#endif

Application app;
Router apiRouter("/api");

char basicAuth[BASIC_AUTH_LENGTH];
char softApSsid[SOFT_AP_SSID_LENGTH];
char softApPassword[SOFT_AP_PASSWORD_LENGTH];
char mdnsName[MDDNS_NAME_LENGTH];
bool flowControl;
bool autoDisableAP;

char authBuffer[AUTH_BUFFER_LENGHT];
char presetDeviceBuffer[4];
struct StationCredentials {
  char ssid[SSID_MAX_LENGTH];
  char password[PASSWORD_MAX_LENGHT];
};
StationCredentials stationProfiles[WIFI_PROFILE_COUNT] = {};
size_t activeProfileIndex = 0;
bool tryLegacyCredentials = false;
bool waitingForStationAtBoot = false;
unsigned long lastReconnect = 0;
const char* lastStationError = "";
bool shouldRestart = false;
unsigned long requestStart;

void logRequestStart(Request &req, Response &res) {
  unsigned long now = millis();
  DEBUG_SERIAL.print(now);
  DEBUG_SERIAL.print(": HTTP ");

  switch (req.method()) {
    case  Request::GET: {
        DEBUG_SERIAL.print("GET ");
        break;
      }
    case  Request::POST: {
        DEBUG_SERIAL.print("POST ");
        break;
      }
    case  Request::PUT: {
        DEBUG_SERIAL.print("PUT ");
        break;
      }
    case  Request::PATCH: {
        DEBUG_SERIAL.print("GET ");
        break;
      }
    case  Request::DELETE: {
        DEBUG_SERIAL.print("DELETE ");
        break;
      }
    default: {}
  }

  DEBUG_SERIAL.print(req.path());
  DEBUG_SERIAL.print(" ");
  requestStart = micros();
}

void logRequestEnd(Request &req, Response &res) {
  float delta = (micros() - requestStart) / 1000.0;
  DEBUG_SERIAL.print(res.bytesSent());
  DEBUG_SERIAL.print(" b ");
  DEBUG_SERIAL.print(delta);
  DEBUG_SERIAL.println(" ms");
}

void auth(Request &req, Response &res) {
  char * authHeader = req.get("Authorization");

  if (strcmp(authHeader, basicAuth) != 0) {
    res.set("WWW-Authenticate", "Basic realm=\"Ultradrive\"");
    res.sendStatus(401);
    res.end();
  }
}

void update(Request &req, Response &res) {
  int contentLength = req.left();

  if (!Update.begin(contentLength)) {
    return res.sendStatus(500);
  }

  if (Update.writeStream(req) != contentLength) {
    return res.sendStatus(500);
  }

  if (!Update.end()) {
    return res.sendStatus(500);
  }

  if (!Update.isFinished()) {
    return res.sendStatus(500);
  }

  shouldRestart = true;
  res.sendStatus(204);
}

void getNetworks(Request &req, Response &res) {
  int n = WiFi.scanNetworks();
  res.set("Content-Type", "application/json");

  res.print("[");
  for (int i = 0; i < n; ++i) {
    res.print('"');
    res.print(WiFi.SSID(i));
    res.print('"');
    if (i < n - 1) {
      res.print(",");
    }
  }
  res.print("]");
}

void getSettings(Request &req, Response &res) {
  res.set("Content-Type", "application/json");
  res.print("{");

  res.print("\"" SOFT_AP_SSID_KEY "\":");
  res.print("\"");
  res.print(softApSsid);
  res.print("\", ");

  res.print("\"" SOFT_AP_PASSWORD_KEY "\":");
  res.print("\"");
  res.print(softApPassword);
  res.print("\", ");

  res.print("\"" AUTH_KEY "\":");
  res.print("\"");
  res.print(basicAuth);
  res.print("\", ");

  res.print("\"" MDNS_HOST_KEY "\":");
  res.print("\"");
  res.print(mdnsName);
  res.print("\", ");

  res.print("\"" FLOW_CONTROL_KEY "\":");
  res.print("\"");
  res.print(flowControl);
  res.print("\", ");

  res.print("\"" AUTO_DISABLE_AP_KEY "\":");
  res.print("\"");
  res.print(autoDisableAP);
  res.print("\"");

  res.print("}");
}

void getVersion(Request &req, Response &res) {
  res.set("Content-Type", "application/json");
  res.print("{");

  res.print("\"version\":");
  res.print("\"");
  res.print(VERSION);
  res.print("\", ");

  res.print("\"buildDate\":");
  res.print("\"");
  res.print(BUILD_DATE);
  res.print("\"");

  res.print("}");
}

void updateSettings(Request &req, Response &res) {
  char name[15];
  char value[BASIC_AUTH_LENGTH];
  preferences.begin("duinodcx", false);

  while (req.left()) {
    req.form(name, 15, value, BASIC_AUTH_LENGTH);
    if (strcmp(name, AUTH_KEY) == 0) {
      preferences.putString(AUTH_KEY, value);
    } else if (strcmp(name, SOFT_AP_SSID_KEY) == 0) {
      preferences.putString(SOFT_AP_SSID_KEY, value);
    } else if (strcmp(name, SOFT_AP_PASSWORD_KEY) == 0) {
      preferences.putString(SOFT_AP_PASSWORD_KEY, value);
    } else if (strcmp(name, MDNS_HOST_KEY) == 0) {
      preferences.putString(MDNS_HOST_KEY, value);
    } else if (strcmp(name, FLOW_CONTROL_KEY) == 0) {
      bool isEnabled = (value[0] != '0');
      preferences.putBool(FLOW_CONTROL_KEY, isEnabled);
    } else if (strcmp(name, AUTO_DISABLE_AP_KEY) == 0) {
      bool isEnabled = (value[0] != '0');
      preferences.putBool(AUTO_DISABLE_AP_KEY, isEnabled);
    } else {
      preferences.end();
      return res.sendStatus(400);
    }
  }

  preferences.end();
  res.sendStatus(204);

  shouldRestart = true;
}

void getConnection(Request &req, Response &res) {
  const bool connected = WiFi.status() == WL_CONNECTED;
  res.set("Content-Type", "application/json");
  res.print("{");

  res.print("\"current\":");
  res.print("\"");
  if (connected) {
    res.print(WiFi.SSID());
  }
  res.print("\",");

  res.print("\"ip\":");
  res.print("\"");
  if (connected) {
    res.print(WiFi.localIP());
  }
  res.print("\", \"lastError\":\"");
  res.print(lastStationError);
  res.print("\"");

  res.print("}");
}

bool hasSavedProfile() {
  for (size_t i = 0; i < WIFI_PROFILE_COUNT; ++i) {
    if (stationProfiles[i].ssid[0]) {
      return true;
    }
  }
  return false;
}

bool saveStationProfiles(const StationCredentials profiles[WIFI_PROFILE_COUNT]) {
  if (!preferences.begin("duinodcx", false)) {
    return false;
  }
  const size_t expected = sizeof(StationCredentials) * WIFI_PROFILE_COUNT;
  const bool saved = preferences.putBytes(WIFI_PROFILES_KEY, profiles, expected) == expected;
  preferences.end();
  return saved;
}

void loadStationCredentials() {
  memset(stationProfiles, 0, sizeof(stationProfiles));
  activeProfileIndex = 0;
  const size_t expected = sizeof(StationCredentials) * WIFI_PROFILE_COUNT;
  if (preferences.isKey(WIFI_PROFILES_KEY)) {
    tryLegacyCredentials = false;
    if (preferences.getBytes(WIFI_PROFILES_KEY, stationProfiles, expected) != expected) {
      memset(stationProfiles, 0, sizeof(stationProfiles));
    }
  } else if (preferences.isKey(WIFI_CREDENTIALS_KEY)) {
    tryLegacyCredentials = false;
    if (preferences.getBytes(WIFI_CREDENTIALS_KEY, &stationProfiles[0], sizeof(StationCredentials))
          != sizeof(StationCredentials)) {
      stationProfiles[0] = {};
    }
  } else {
    tryLegacyCredentials = true;
  }
  for (size_t i = 0; i < WIFI_PROFILE_COUNT; ++i) {
    stationProfiles[i].ssid[SSID_MAX_LENGTH - 1] = '\0';
    stationProfiles[i].password[PASSWORD_MAX_LENGHT - 1] = '\0';
  }
}

void startStation(unsigned long now, size_t index = 0) {
  lastReconnect = now;
  for (size_t offset = 0; offset < WIFI_PROFILE_COUNT; ++offset) {
    const size_t candidate = (index + offset) % WIFI_PROFILE_COUNT;
    if (stationProfiles[candidate].ssid[0]) {
      activeProfileIndex = candidate;
      WiFi.begin(stationProfiles[candidate].ssid, stationProfiles[candidate].password);
      return;
    }
  }
}

void migrateLegacyStation() {
  if (!tryLegacyCredentials) {
    return;
  }
  WiFi.SSID().toCharArray(stationProfiles[0].ssid, sizeof(stationProfiles[0].ssid));
  WiFi.psk().toCharArray(stationProfiles[0].password, sizeof(stationProfiles[0].password));
  if (stationProfiles[0].ssid[0]) {
    saveStationProfiles(stationProfiles);
  }
  tryLegacyCredentials = false;
}

void manageWifi(unsigned long now) {
  const bool connected = WiFi.status() == WL_CONNECTED;
  if (waitingForStationAtBoot && (connected || now - lastReconnect >= CONNECTION_TIMEOUT)) {
    waitingForStationAtBoot = false;
  }
  if (!waitingForStationAtBoot) {
    const bool apEnabled = (WiFi.getMode() & WIFI_AP) != 0;
    const bool needAp = !connected || !autoDisableAP;
    if (needAp && !apEnabled) {
      WiFi.softAP(softApSsid, softApPassword);
    } else if (!needAp && apEnabled) {
      WiFi.softAPdisconnect(true);
    }
  }
  if (!connected && hasSavedProfile() &&
      now - lastReconnect >= RECONNECT_INTERVAL) {
    startStation(now, (activeProfileIndex + 1) % WIFI_PROFILE_COUNT);
  }
}

void getWifiProfiles(Request &, Response &res) {
  const bool connected = WiFi.status() == WL_CONNECTED;
  res.set("Content-Type", "application/json");
  res.print("{\"current\":\"");
  if (connected) {
    res.print(WiFi.SSID());
  }
  res.print("\",\"ip\":\"");
  if (connected) {
    res.print(WiFi.localIP());
  }
  res.print("\",\"profiles\":[");
  for (size_t i = 0; i < WIFI_PROFILE_COUNT; ++i) {
    res.print('"');
    res.print(stationProfiles[i].ssid);
    res.print('"');
    if (i + 1 < WIFI_PROFILE_COUNT) {
      res.print(',');
    }
  }
  res.print("]}");
}

void putWifiProfile(Request &req, Response &res) {
  int slot = -1;
  StationCredentials candidate = {};
  char name[10];
  char value[PASSWORD_MAX_LENGHT];

  while (req.left()) {
    if (!req.form(name, sizeof(name), value, sizeof(value))) {
      return res.sendStatus(400);
    }
    if (strcmp(name, POST_PARAM_SLOT_KEY) == 0 && strlen(value) == 1 &&
        value[0] >= '0' && value[0] < '0' + WIFI_PROFILE_COUNT) {
      slot = value[0] - '0';
    } else if (strcmp(name, POST_PARAM_SSID_KEY) == 0 && strlen(value) < sizeof(candidate.ssid)) {
      strcpy(candidate.ssid, value);
    } else if (strcmp(name, POST_PARAM_PASSWORD_KEY) == 0) {
      strcpy(candidate.password, value);
    } else {
      return res.sendStatus(400);
    }
  }

  if (slot < 0) {
    return res.sendStatus(400);
  }

  StationCredentials updated[WIFI_PROFILE_COUNT];
  memcpy(updated, stationProfiles, sizeof(updated));
  if (!candidate.ssid[0]) {
    updated[slot] = {};
  } else {
    updated[slot] = candidate;
  }

  if (!saveStationProfiles(updated)) {
    return res.sendStatus(500);
  }
  memcpy(stationProfiles, updated, sizeof(stationProfiles));
  tryLegacyCredentials = false;
  getWifiProfiles(req, res);
}

void updateConnection(Request &req, Response &res) {
  lastStationError = "";
  StationCredentials candidate = {};
  char name[10];
  char value[PASSWORD_MAX_LENGHT];

  while (req.left()) {
    if (!req.form(name, sizeof(name), value, sizeof(value))) {
      return res.sendStatus(400);
    }
    if (strcmp(name, POST_PARAM_SSID_KEY) == 0 && strlen(value) < sizeof(candidate.ssid)) {
      strcpy(candidate.ssid, value);
    } else if (strcmp(name, POST_PARAM_PASSWORD_KEY) == 0) {
      strcpy(candidate.password, value);
    } else {
      return res.sendStatus(400);
    }
  }

  if (!candidate.ssid[0]) {
    lastStationError = "Choose a Wi-Fi network before connecting.";
    res.status(400);
    res.set("X-DCX-Wifi-Error", lastStationError);
    res.print(lastStationError);
    return;
  }
  WiFi.disconnect(false, false);
  const wl_status_t initialStatus = WiFi.begin(candidate.ssid, candidate.password);
  const unsigned long started = millis();
  const unsigned long manualTimeout = 25000;
  wl_status_t status = initialStatus;
  while (status != WL_CONNECTED && status != WL_CONNECT_FAILED &&
         millis() - started < manualTimeout) {
    #ifdef ESP8266
      if (status == WL_WRONG_PASSWORD) {
        break;
      }
    #endif
    delay(25);
    deviceManager.processIncoming(millis());
    status = WiFi.status();
  }
  const bool connected = status == WL_CONNECTED && WiFi.SSID() == candidate.ssid;
  StationCredentials updated[WIFI_PROFILE_COUNT];
  memcpy(updated, stationProfiles, sizeof(updated));
  size_t targetSlot = 0;
  bool matched = false;
  for (size_t i = 0; i < WIFI_PROFILE_COUNT; ++i) {
    if (strcmp(updated[i].ssid, candidate.ssid) == 0) {
      targetSlot = i;
      matched = true;
      break;
    }
  }
  if (!matched) {
    for (size_t i = 0; i < WIFI_PROFILE_COUNT; ++i) {
      if (!updated[i].ssid[0]) {
        targetSlot = i;
        break;
      }
    }
  }
  updated[targetSlot] = candidate;
  if (!connected || !saveStationProfiles(updated)) {
    if (connected) {
      lastStationError = "Connected, but could not save Wi-Fi settings.";
    #ifdef ESP8266
    } else if (status == WL_WRONG_PASSWORD) {
      lastStationError = "The Wi-Fi module reported an authentication failure.";
    #endif
    } else if (status == WL_NO_SSID_AVAIL) {
      lastStationError = "The Wi-Fi module could not find the selected network.";
    } else if (status == WL_CONNECT_FAILED) {
      lastStationError = "The Wi-Fi module reported a connection failure.";
    } else {
      lastStationError = "The Wi-Fi connection did not complete within 25 seconds.";
    }
    WiFi.disconnect(false, false);
    startStation(millis(), activeProfileIndex);
    res.status(connected ? 500 : 400);
    res.set("Content-Type", "text/plain; charset=utf-8");
    res.set("X-DCX-Wifi-Error", lastStationError);
    res.print(lastStationError);
    return;
  }
  memcpy(stationProfiles, updated, sizeof(stationProfiles));
  activeProfileIndex = targetSlot;
  tryLegacyCredentials = false;
  waitingForStationAtBoot = false;
  return getConnection(req, res);
}

void removeConnection(Request &, Response &res) {
  StationCredentials empty[WIFI_PROFILE_COUNT] = {};
  if (!saveStationProfiles(empty)) {
    return res.sendStatus(500);
  }
  res.sendStatus(204);
  memset(stationProfiles, 0, sizeof(stationProfiles));
  activeProfileIndex = 0;
  lastStationError = "";
  tryLegacyCredentials = false;
  waitingForStationAtBoot = false;
  WiFi.softAP(softApSsid, softApPassword);
  WiFi.disconnect(false, false);
}

void getDevice(Request &req, Response &res) {
  res.set("Content-Type", "application/binary");
  deviceManager.writeDevice(&res);
}

void getStatus(Request &req, Response &res) {
  res.set("Content-Type", "application/binary");
  deviceManager.writeDeviceStatus(&res);
}

void selectDevice(Request &req, Response &res) {
  char buffer[4] = {};
  const int length = req.left();
  if (length <= 0 || length >= int(sizeof(buffer)) ||
      req.readBytes(reinterpret_cast<uint8_t*>(buffer), length) != size_t(length)) {
    return res.sendStatus(400);
  }
  for (int i = 0; i < length; ++i) {
    if (buffer[i] < '0' || buffer[i] > '9') {
      return res.sendStatus(400);
    }
  }
  if (!deviceManager.setSelected(atoi(buffer))) {
    return res.sendStatus(400);
  }
  res.sendStatus(204);
}

void getState(Request &req, Response &res) {
  res.set("Content-Type", "application/binary");
  res.write(deviceManager.getSelected());
  deviceManager.writeDevice(&res);
  deviceManager.writeDevices(&res);
}

void getPresetBank(Request &req, Response &res) {
  deviceManager.writePresetDocument(&res, false);
}

void getCurrentPreset(Request &req, Response &res) {
  deviceManager.writePresetDocument(&res, true);
}

void putPresetBank(Request &req, Response &res) {
  deviceManager.receivePresetDocument(&req, &res, false);
}

void putCurrentPreset(Request &req, Response &res) {
  deviceManager.receivePresetDocument(&req, &res, true);
}

void createDirectCommand(Request &req, Response &res) {
  while (req.left()) {
    deviceManager.processOutgoing(&req);
  }

  res.sendStatus(204);
}

void processWebServer() {
  WiFiClient client = httpServer.available();

  if (client.connected()) {
    app.process(&client);
  }
}

void restartIfNeeded() {
  if (shouldRestart) {
    delay(5000);
    ESP.restart();
  }
}

void loadPreferences() {
  pinMode(RESET_PIN, INPUT_PULLUP);

  preferences.begin("duinodcx", false);

  unsigned long now = millis();
  while (!digitalRead(RESET_PIN)) {
    if (millis() - now > 1000) {
      preferences.clear();
      break;
    }
  }

  if (!preferences.getString(AUTH_KEY, basicAuth, BASIC_AUTH_LENGTH)) {
    strcpy(basicAuth, DEFAULT_AUTH);
  }

  if (!preferences.getString(SOFT_AP_SSID_KEY, softApSsid, SOFT_AP_SSID_LENGTH)) {
    strcpy(softApSsid, DEFAULT_SOFT_AP_SSID);
  }

  if (!preferences.getString(SOFT_AP_PASSWORD_KEY, softApPassword, SOFT_AP_PASSWORD_LENGTH)) {
    strcpy(softApPassword, DEFAULT_SOFT_AP_PASSWORD);
  }

  if (!preferences.getString(MDNS_HOST_KEY, mdnsName, MDDNS_NAME_LENGTH)) {
    strcpy(mdnsName, DEFAULT_MDNS_NAME);
  }

  flowControl = preferences.getBool(FLOW_CONTROL_KEY, DEFAULT_FLOW_CONTROL);

  autoDisableAP = preferences.getBool(AUTO_DISABLE_AP_KEY, DEFAULT_AUTO_DISABLE_AP);
  loadStationCredentials();

  preferences.end();
}

void setupHttpServer() {
  app.header("Authorization", authBuffer, AUTH_BUFFER_LENGHT);
  app.header("X-DCX-Device", presetDeviceBuffer, sizeof(presetDeviceBuffer));

  apiRouter.get("/state", &getState);
  apiRouter.get("/preset-bank", &getPresetBank);
  apiRouter.get("/current-preset", &getCurrentPreset);
  apiRouter.put("/preset-bank", &putPresetBank);
  apiRouter.put("/current-preset", &putCurrentPreset);
  apiRouter.get("/status", &getStatus);
  apiRouter.put("/selected", &selectDevice);
  apiRouter.post("/commands", &createDirectCommand);
  apiRouter.get("/connection", &getConnection);
  apiRouter.patch("/connection", &updateConnection);
  apiRouter.del("/connection", &removeConnection);
  apiRouter.get("/wifi-profiles", &getWifiProfiles);
  apiRouter.put("/wifi-profiles", &putWifiProfile);
  apiRouter.get("/settings", &getSettings);
  apiRouter.patch("/settings", &updateSettings);
  apiRouter.get("/networks", &getNetworks);
  apiRouter.post("/update", &update);
  apiRouter.get("/version", &getVersion);


  app.use(&logRequestStart);
  app.use(&auth);
  app.route(&apiRouter);
  app.route(staticFiles());
  app.use(&logRequestEnd);

  httpServer.begin();
}

void setup() {
  #ifdef ESP32
    Serial.begin(38400);
    UltradriveSerial.begin(38400);
  #elif defined(ESP8266)
    Serial.begin(38400);
    Serial1.begin(38400);
  #endif

  loadPreferences();

  if (flowControl) {
    deviceManager.enableFlowControl(true);
    pinMode(RTS_PIN, OUTPUT);
    pinMode(CTS_PIN, INPUT_PULLUP);
  }

  WiFi.persistent(false);
  WiFi.mode(WIFI_STA);
  migrateLegacyStation();
  waitingForStationAtBoot = autoDisableAP && hasSavedProfile();
  startStation(millis(), 0);
  manageWifi(millis());

  setupHttpServer();

  MDNS.begin(mdnsName);
  MDNS.addService("http", "tcp", 80);
}

void loop() {
  unsigned long now = millis();
  deviceManager.processIncoming(now);
  processWebServer();
  manageWifi(millis());
  #ifdef ESP8266
    MDNS.update();
  #endif
  restartIfNeeded();
}
