# Water Pump Control Zigbee Device User Manual

The Water Pump Control is a Zigbee device for controlling water pumps. It is typically used in a watering system to water plants with small brushless DC pumps.

> [!NOTE]
> The files that this manual refers to are in the [Parts](./Parts), [Gerbers](./Gerbers), [Guides](./Guides), [Binaries](./Binaries) and [Integrations](./Integrations) folders of this repository. To download them all, select `Code` and then `Download ZIP` on the [repository page](https://github.com/ByteZoo-Automations/water-pump-control).

> [!WARNING]
> The Water Pump Control is a do-it-yourself design. The assembled device has not been tested or certified against any safety, radio or other regulatory standard. It is built for 12 V DC loads only: never connect household AC power to it. The device and its 12 V power adapter are not waterproof and must stay dry. The device is not a safety device: it cannot detect a leak, an overflow or an empty container, and its run-time limit ends a single run, not an automation that keeps switching a pump on. Set up the pumps, hoses and containers so that escaping water cannot cause damage. Build and use it at your own risk.

## Bill of Materials

The Water Pump Control Zigbee Device consists of the following parts:

* 1x: Seeed Studio XIAO ESP32-C6
  * [Seeed Studio XIAO ESP32-C6](https://www.seeedstudio.com/Seeed-Studio-XIAO-ESP32C6-p-5884.html)
  * [Seeed Studio XIAO ESP32-C6 (Amazon)](https://www.amazon.com/dp/B0DJ6N55FX)
* 1x: SunFounder 4-Channel Relay Module
  * [SunFounder 4-Channel Relay Module](https://www.sunfounder.com/products/4channel-relay-shield)
  * [SunFounder 4-Channel Relay Module (Amazon)](https://www.amazon.com/dp/B00E0NSORY)
* 1x: Fuse (6.3A, 250VAC, 5x20mm)
  * [021806.3MXP](https://www.digikey.com/en/products/detail/littelfuse-inc/021806-3MXP/777616)
* 1x: Fuseholder (Surface Mount)
  * [0031.8221](https://www.digikey.com/en/products/detail/schurter-inc/0031-8221/669927)
* 1x: Fuseholder Cover
  * [0853.0551](https://www.digikey.com/en/products/detail/schurter-inc/0853-0551/669930)
* 4x: Resettable PTC Fuse (1.1A Hold, 16V, 1812, Surface Mount)
  * [1812L110/16DR](https://www.digikey.com/en/products/detail/littelfuse-inc/1812L110-16DR/2240063)
* 1x: DC Converter (Input 6.5V-36V, Output 5V 1A, Surface Mount)
  * [TSR 1-2450SM](https://www.digikey.com/en/products/detail/traco-power/TSR-1-2450SM/9383767)
* 5x: Schottky Diode (40V, 1A, SMA)
  * [SS14-E3/61T](https://www.digikey.com/en/products/detail/vishay-general-semiconductor-diodes-division/SS14-E3-61T/1091538)
* 1x: Schottky Diode (20V, 1A, SMA)
  * [SS12-E3/61T](https://www.digikey.com/en/products/detail/vishay-general-semiconductor-diodes-division/SS12-E3-61T/1091537)
* 1x: Aluminum Capacitor (22µF, 50V, Surface Mount, 6.3x5.8mm)
  * [EEE-FK1H220P](https://www.digikey.com/en/products/detail/panasonic-industry/EEE-FK1H220P/765980)
* 1x: Aluminum Capacitor (100µF, 16V, Surface Mount, 6.3x5.8mm)
  * [EEE-FK1C101P](https://www.digikey.com/en/products/detail/panasonic-industry/EEE-FK1C101P/701690)
* 1x: Ceramic Capacitor (100nF, 50V, 0805)
  * [C0805C104K5RACTU](https://www.digikey.com/en/products/detail/kemet/C0805C104K5RACTU/411169)
* 1x: DC Connector Jack (2.50mm ID, 5.50mm OD, Through-Hole, Right Angle)
  * [PJ-063BH](https://www.digikey.com/en/products/detail/same-sky-formerly-cui-devices/PJ-063BH/2161209)
* 1x: Connector Header (6-Pin, 0.100" (2.54mm))
  * [PREC006SAAN-RC](https://www.digikey.com/en/products/detail/sullins-connector-solutions/PREC006SAAN-RC/2774848)
* 4x: JST-XH Connector (Header, Through-Hole, Right Angle, 2-Pin, Male)
  * [S2B-XH-A-1](https://www.digikey.com/en/products/detail/jst-sales-america-inc/S2B-XH-A-1/9961922)
* 4x: JST-XH Connector Housing (Receptacle, 2-Pin, 0.098" (2.50mm))
  * [XHP-2](https://www.digikey.com/en/products/detail/jst-sales-america-inc/XHP-2/555485)
* 8x: JST-XH Crimp Contact (Socket, 22-28 AWG)
  * [SXH-001T-P0.6](https://www.digikey.com/en/products/detail/jst-sales-america-inc/SXH-001T-P0-6/527370)
* 4x: Terminal Block Connector (Horizontal, Through-Hole, 2-Wire, 0.200" (5.08mm))
  * [1715721](https://www.digikey.com/en/products/detail/phoenix-contact/1715721/260631)
* 8x: 20 AWG Solid Wire (Length: 27mm)
  * [BNTECHGO 20 AWG Solid Wire](https://www.amazon.com/dp/B08DY3S8HN)
* 1x: Rainbow Connector Cable (Length: 130mm)
  * [Dupont Connector Kit](https://www.amazon.com/dp/B07TB8QXMC)
* 2x: Dupont Connectors (6-Pin, Female)
  * [Dupont Connector Kit](https://www.amazon.com/dp/B07TB8QXMC)
* 12x: Dupont Crimp Contact (Female)
  * [Dupont Connector Kit](https://www.amazon.com/dp/B07TB8QXMC)
* 1x: DC Power Adapter (12V, 5A, 2.5x5.5mm)
  * [ALITOVE DC 12V 5A Power Supply Adapter](https://www.amazon.com/dp/B01GEA8PQA)
* 8x: Phillips Screw M2x4mm
  * [Phillips Screw Set](https://www.amazon.com/dp/B08ZMZ1FSR)
* 4x: Flathead Screw M2.2x10mm
  * [Flathead Screw Set](https://www.amazon.com/dp/B0CJJLM8LX)
* 2x: 3D-Printed Parts
  * [Controller_Base.3mf](./Parts/Controller_Base.3mf)
  * [Controller_Cover.3mf](./Parts/Controller_Cover.3mf) / [Controller_Cover_Handles.3mf](./Parts/Controller_Cover_Handles.3mf) (wall-mount version)
* 1x: Custom PCB
  * [Water_Pump_Control_Gerbers.zip](./Gerbers/Water_Pump_Control_Gerbers.zip)
* 4x: Silicone Pads 10mm (Optional)

Before assembling the device, make sure you have all the required parts, including the 3D-printed parts and the custom PCB.

> [!NOTE]
> The 3D-printed parts do not require any special print configuration (Print Settings: 0.20mm Balanced, Infill: 15%, Nozzle: 0.4mm, Material: PLA), except that [Controller_Cover.3mf](./Parts/Controller_Cover.3mf) requires supports, since the DC and XH connector slots have overhangs. For more information on ordering a custom PCB, see [Order Custom PCB](https://github.com/ByteZoo-Automations/guides/blob/main/Guides/Order%20Custom%20PCB.md).

## Assembly Instructions

Here are the device assembly instructions:

* Carrier Board: Solder each component onto the `Custom PCB` according to the [Water Pump Control Assembly.pdf](./Guides/Water%20Pump%20Control%20Assembly.pdf) diagram. The PCB components are:
  * F1 Fuse: 021806.3MXP
  * F1 Holder: 0031.8221
  * F1 Holder Cover: 0853.0551
  * F2-F5 Resettable PTC Fuses: 1812L110/16DR
  * U1 DC Converter: TSR 1-2450SM
  * D1, D3-D6 Schottky Diodes: SS14-E3/61T
  * D2 Schottky Diode: SS12-E3/61T
  * C1 Aluminum Capacitor: EEE-FK1H220P
  * C2 Aluminum Capacitor: EEE-FK1C101P
  * C3 Ceramic Capacitor: C0805C104K5RACTU
  * J1 DC Connector Jack: PJ-063BH
  * J2 Connector Header: PREC006SAAN-RC
  * J3-J6 JST-XH Connectors: S2B-XH-A-1
  * J7-J10 Terminal Block Connectors: 1715721
  * U2 XIAO ESP32-C6

> [!NOTE]
> All components except the connectors J1-J10 are surface-mount parts. Solder the surface-mount parts first, lowest first: C3, the diodes, the PTC fuses F2-F5 and the XIAO ESP32-C6, then C1, C2, U1 and the fuse holder. Solder the connectors J1-J10 last.

* XIAO ESP32-C6: The module is soldered flat onto the board by its castellated edge pads, without pin headers. Place it with the USB-C connector at the top board edge, solder one corner pad, check that every edge pad sits over its pad on the board, then solder the remaining pads.

* **Warning**: The following components require a specific orientation. [Water Pump Control Board Polarity.pdf](./Guides/Water%20Pump%20Control%20Board%20Polarity.pdf) shows each one on the board and lists multimeter checks for after soldering:
  * D1-D6 Diodes: The band on the diode marks the cathode. It goes at the end marked `K`, which is the closed end of the outline on the board.
  * C1-C2 Electrolytic Capacitors: The black stripe on top of the can marks the negative side. The `+` mark on the board is the positive side, and the beveled corners of the capacitor base match the beveled corners of the outline.
  * U1 5V Converter: The side with two pins faces C1 and C2. Pin 1 is marked with a triangle on the board.
  * U2 XIAO ESP32-C6: The USB-C connector faces the top board edge.

* Secure the assembled Carrier Board to [Controller_Base.3mf](./Parts/Controller_Base.3mf) with four M2x4mm Phillips screws.

* Relay Cable Connectors: Using 20 AWG solid wire, create eight connectors, each 27mm long. Strip 7mm of insulation from each end. Insert the connectors into terminal blocks J7-J10 on the Carrier Board and secure them.

* Relay Module: Insert the Relay Cable Connectors into the terminal connectors of the Relay Module. Secure the Relay Module to [Controller_Base.3mf](./Parts/Controller_Base.3mf) with four M2x4mm Phillips screws. Then tighten the terminal screws to secure the connectors.

* Rainbow Cable: Create a 130mm rainbow connector cable with 6-pin Dupont connectors on both ends. Use the Rainbow Cable to connect the J2 connector on the Carrier Board to the header pins on the Relay Module, matching the pin names printed next to J2 (`VCC`, `IN4`-`IN1`, `GND`, top to bottom; the same order as on the Relay Module, so the cable is not twisted).

* Pump Cables: Fit each pump cable with a JST-XH plug. Crimp one SXH-001T-P0.6 contact onto each of the two pump wires and push both contacts into an XHP-2 housing until they lock.

* Place [Controller_Cover.3mf](./Parts/Controller_Cover.3mf) on top of [Controller_Base.3mf](./Parts/Controller_Base.3mf) and secure it with four M2.2x10mm flathead screws.

* Power on the device by plugging the DC Power Adapter into connector J1.

* Connect the pumps to connectors J3-J6. Make sure each pump's positive and negative wires match the polarity marked on the Carrier Board.

![Figure 1](./Images/Device%20-%201.jpg)

![Figure 2](./Images/Device%20-%202.jpg)

![Figure 3](./Images/Device%20-%203.jpg)

## Device Software

* Flash Device Software: Flash the prebuilt firmware in the [Binaries](./Binaries) folder to the `XIAO ESP32-C6` with `esptool` (`pip install esptool`). Connect the XIAO to the computer with a USB-C data cable and run the following command from inside the folder (on Windows the port is a `COM` port):

```
python -m esptool --chip esp32c6 --port /dev/ttyACM0 --baud 460800 --before default-reset --after hard-reset write-flash @flash_args
```

> [!NOTE]
> If esptool cannot connect, hold the XIAO's `BOOT` button while plugging in the cable, then run the command again. The XIAO ESP32-C6 can be flashed before or after it is soldered to the Carrier Board.

> [!NOTE]
> The USB-C connector of the XIAO ESP32-C6 sits at the top edge of the Carrier Board, close to the board surface. Flash the device before securing the Carrier Board to [Controller_Base.3mf](./Parts/Controller_Base.3mf), or use a USB-C cable with a slim plug.

> [!WARNING]
> Flash with the DC Power Adapter unplugged, and never leave a USB cable connected while the adapter is plugged in. With 12V on, the 5V rail feeds the USB port through D2, which is not supported. USB alone powers the XIAO ESP32-C6 for flashing; the Relay Module stays unpowered.

* Zigbee2MQTT: Use the [Water_Pump_Control.mjs](./Integrations/Water_Pump_Control.mjs) external converter in Zigbee2MQTT. Copy the file into the `external_converters` folder next to the Zigbee2MQTT `configuration.yaml` (create the folder if it does not exist), restart Zigbee2MQTT, and then pair the device. Zigbee2MQTT 2.11.0 and later loads external converters only when `enable_external_js` is set to `true` in the `advanced` section of `configuration.yaml`; new installations have it disabled.

* Home Assistant (ZHA): Use the [Water_Pump_Control.py](./Integrations/Water_Pump_Control.py) quirk (quirks v2) in the Zigbee Home Automation integration. Copy the file into the custom quirks folder set with `custom_quirks_path` in the `zha` section of `configuration.yaml`, restart Home Assistant, and then pair the device. ZHA creates the four pump switches (`Pump 1` to `Pump 4`) by itself; the quirk only sets the device name. The quirk is not needed when the device is connected through Zigbee2MQTT.

> [!NOTE]
> The external converter is written for Zigbee2MQTT 2.12.1 or later and the quirk for Home Assistant 2026.7 or later. In Home Assistant the pumps are the switches `Pump 1` to `Pump 4`, whether the device is connected through ZHA or through Zigbee2MQTT. In the Zigbee2MQTT device page the same switches appear as `state_pump_1` to `state_pump_4`, next to an `identify` button.

## Device Usage

* Connect Device to Zigbee Network: After flashing the software, power on the device to start the connection process. In Zigbee2MQTT, select `Permit Join` to allow the device to connect to the Zigbee network; in Home Assistant, add a new device in the Zigbee Home Automation integration. The built-in LED of the XIAO ESP32-C6 blinks until the connection completes, then turns off. The LED and the `BOOT` button are inside the box: remove [Controller_Cover.3mf](./Parts/Controller_Cover.3mf) to see the LED or to reach the button. If you need to reconnect the device, press and hold the `BOOT` button for more than 3 seconds: the pumps are switched off, the LED lights for a second, and the device forgets its network and starts searching again.

* Water Pump Control: Once the device is connected to the Zigbee network, you can turn each pump on and off.

* Identify: `Identify` from Zigbee2MQTT or Home Assistant blinks the built-in LED for the requested time.

> [!NOTE]
> The device enforces the following limits by itself.
> * Run time: A pump is switched off after it has run for 5 minutes, and the device reports it as off. To run a pump longer, switch it on again.
> * Start delay: Pumps start at least 0.5 seconds apart, so pumps that are switched on together start one after another.
> * Rest time: A pump that has just stopped waits 1 second before it starts again.
> * Coordinator check: While a pump is running, the device reports a pump state every 10 seconds and expects Zigbee2MQTT or ZHA to acknowledge it. If no acknowledgment arrives for 60 seconds, all pumps are switched off. When the acknowledgments return, the device reports the pump states again. The check starts working once the first report after power-on has been acknowledged.

> [!NOTE]
> The device supports up to four 12V DC pumps. Each pump line has its own resettable PTC fuse (F2-F5, 1.1A hold): a pump must draw no more than 1A, and the total draw of all pumps must not exceed 4A. A pump that stops by itself while its relay is on has probably tripped its fuse (shorted lead, water in the pump or a blocked impeller): switch it off, fix the cause and wait a minute before switching it on again. Use 22 AWG wire with the XH crimp terminals.

* The device has been tested as part of a watering system with the following additional items:
  * 2x: [HiLetgo Water Pump 240L/H DC 12V 4.2W (2pcs)](https://www.amazon.com/dp/B07X9L5RNS)
  * 1x: [5-Gallon Heavy-Duty Bucket (6-Pack)](https://www.amazon.com/dp/B0DZ7SNZ2P)
  * 4x: [Gamma Seal Lid](https://www.amazon.com/dp/B0089QJQTS)
  * 1x: [Drip Irrigation System Kit](https://www.amazon.com/dp/B08CRSYCQS)

<!--- Category: Devices, Tags: Zigbee, Water Pump Control --->