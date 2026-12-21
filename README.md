DuinoDCX [![Build Status](https://travis-ci.org/lasselukkari/DuinoDCX.svg?branch=master)](https://travis-ci.org/lasselukkari/DuinoDCX)
========
ESP32 and ESP8266 based WIFI remote controller for the [Behringer Ultradrive Pro / DCX2496](https://www.behringer.com/p/P0B6H).

<img src="https://i.imgur.com/2BB5tPi.png" width="100%" />

## Disclaimer
I take no responsibility if you destroy your sound system using this.

## Introduction Video
[![DuinoDCX Demo Video](https://i.imgur.com/CIlFvt8.png)](https://streamable.com/z9yxto)

A big thank you for <em>DCX Link</em> for creating the video.

## Online Demo
https://lasselukkari.github.io/dcx-ui

## User Guide
[The user guide](https://lasselukkari.github.io/DuinoDCX) includes step by step instructions for building the harware setup and goes trough the software installation and basic usage. Contributions to the manual are really welcome.

## Known limitations
* Device selection and response routing have been tested with simulated device IDs. A physical chain still requires hardware verification.
* Internal preset saving and recall have been tested with a simulated device and still require hardware verification.

### Internal presets

Open **Internal presets** from the controller menu, next to **Settings**. The panel opens over the controller. **Read presets** lists the occupied slots and lets you download the internal bank. **Read active preset** shows the slot and name reported by the processor.

The experimental **Save active preset** and **Recall slot** controls read back the device after transfer. A save is verified against the complete bank. A recall is verified against the active slot, name and parameters. Use the read-only build for hardware testing that only requires reading and exporting presets.

## Support
The project is free software and there is no official support.

If you need help or have a feature request please [create an issue](https://github.com/lasselukkari/DuinoDCX/issues/new/choose).

### User Interface
The user interface has been split to a separate project [dcx-ui](https://github.com/lasselukkari/dcx-ui).

### Wi-Fi

Use **Wifi Setup** to connect to your Wi-Fi network. A successful connection saves the SSID and password in flash. DuinoDCX tries that network on startup and starts its access point if it cannot connect within 10 seconds. It keeps retrying the saved network while the access point is available.

**Automatically disable AP** in **Settings** controls whether the access point closes after a successful connection. It is enabled for new configurations. Forgetting the network in **Wifi Setup** clears the saved connection and enables the access point.

### Required Hardware
* ESP32 or ESP8266 development board
* RS232 To TTL converter

or

* The [SerialChiller](https://github.com/lasselukkari/SerialChiller) board

> **Note:** On ESP8266, logging output is sent to UART1 (TX pin at D4).

### Building and uploading
You only need to do this if you are planning to modify the source code. You can use ready made binaries if you just want to use the software. 

Run `npm install` to fetch dependencies.

To build the project run `npm run build`.

The build command will read the minified user interface files and then rewrites the gzipped hex payloads for the static files to `DuinoDCX/StaticFiles.h` file.

Open the `DuinoDCX/DuinoDCX.ino` Arduino sketch file using Arduino IDE. Set the Partition Scheme to Minimal SPIFFS (Large apps with OTA) and upload the project to the microcontroller.

Precompiled binaires can be uploded using the ESP32 OTAWebUpdater example or using the built in functionality after the initial installation.

## Acknowledgements
Thanks to Ilkka Huhtakallio for contributing the transfer function code for the user interface. Without him this project would not have all those pretty graphs.

## License
[MIT](LICENSE)
