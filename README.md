# Water Pump Control Zigbee Device

The Water Pump Control is a small Zigbee controller for up to four 12 V water pumps. It is built for watering systems: each pump sits in a bucket or a tank, a hose runs to the plants, and Home Assistant or Zigbee2MQTT switches the pumps on a schedule, when a soil moisture sensor reports dry soil, or at the tap of a button. The device joins your Zigbee network like any other smart switch, and it keeps the pumps safe on its own: a pump never runs longer than five minutes at a time, pumps start one after another instead of all at once, and every pump is switched off if the device loses contact with your home automation.

![Figure 1 (Water Pump Control Zigbee Device)](./Images/Device%20-%204.jpg)

## Description

The device is a single 3D-printed box with two circuit boards inside:

* Carrier Board: A small custom circuit board that carries a Seeed Studio XIAO ESP32-C6 module, which runs the Zigbee radio and the firmware. The board takes 12 V from a standard barrel-jack power adapter, makes the 5 V the electronics need, and holds the protection parts: a main fuse, a self-resetting fuse for each pump line, a diode that guards against a reversed adapter, and a diode across every pump output that absorbs the spike a motor makes when it is switched off. Four JST-XH sockets on the board take the pump leads, for pumps of up to 1 A each and 4 A together.
* Relay Module: A SunFounder 4-channel relay module, a common hobby-electronics part, whose contacts switch the 12 V to the pumps. It is wired to the carrier board with short solid-core jumpers and a six-wire ribbon cable.

The box comes in a desk version and a wall-mount version. Everything needed to build the device is in this repository: the [Gerber files](./Gerbers) for the circuit board, the [print files](./Parts) for the box, the [prebuilt firmware](./Binaries), the [Home Assistant and Zigbee2MQTT definitions](./Integrations), and the [assembly diagram and the board polarity guide](./Guides). The files are firmware version 1.0.2 and revision J of the circuit board. The design sources of the circuit board and the box and the source code of the firmware are not included.

## Features

In your smart home software the Water Pump Control appears as four switches, `Pump 1` to `Pump 4`. Switch one on and the pump runs; switch it off and the pump stops. Behind the switches the device enforces a few rules of its own, so a switch that is left on cannot run a pump for hours or overload the power adapter:

* Run-time limit: A pump switches itself off after five minutes and reports the switch as off. A plant that needs more water simply gets a second run.
* Staggered starts: Pumps switched on together start half a second apart, so their start-up surges do not add up.
* Rest time: A pump that has just stopped waits a second before it starts again.
* Coordinator check: While a pump runs, the device checks every ten seconds that Zigbee2MQTT or Home Assistant is still answering. If nothing answers for a minute, all pumps are switched off, and the device reports their state again once the connection is back.
* Safe start: The pumps are always off after a power outage; no pump state is remembered across a restart.

An indicator LED and a button sit inside the box, on the XIAO ESP32-C6: the LED blinks until the device has joined a Zigbee network and whenever Zigbee2MQTT or Home Assistant asks the device to identify itself, and the button pairs the device with a different network when you move it.

## Benefits

* Watering that takes care of itself: Pair the device with a schedule or a soil moisture sensor and the plants are watered while you are at work, asleep or on vacation, each pump for exactly as long as you decide.
* Four zones from one box: Each pump has its own switch, so herbs on the windowsill, tomatoes on the balcony and the seedling tray can each get their own schedule and their own amount of water.
* Built-in safety: The run-time limit, the start stagger and the coordinator check live in the device itself, so they work even if an automation misfires, the server freezes or the network drops. Each pump line also has its own self-resetting fuse: a shorted lead or a blocked pump trips only that line, and the fuse recovers by itself once the fault is gone.
* Local and private: Zigbee needs no Wi-Fi, no cloud account and no app. The device keeps working when the internet is down, and nothing about your home leaves the house.
* Easy to automate: Because the pumps show up as ordinary switches, every automation you already use can drive them. The only additions are a small [converter file](./Integrations/Water_Pump_Control.mjs) for Zigbee2MQTT or a [quirk file](./Integrations/Water_Pump_Control.py) for Home Assistant, both in this repository.
* Good for your network: The device runs on wall power and acts as a Zigbee router, relaying traffic for battery-powered sensors nearby and extending the reach of your network.
* Affordable and undemanding: It is built from a hobby relay module, a handful of common parts, a small circuit board and two 3D-printed parts, and it runs from a 12 V adapter rated for 5 A. Small aquarium-style pumps, a few buckets and a drip irrigation kit complete the system.

## Usage

* Indoor plants and balconies: Put a pump in a bucket of water next to the plants, run drip lines to the pots and let a schedule water them every morning. Four pumps cover four groups of plants with different needs.
* Soil moisture on demand: Combine the device with soil moisture sensors and water each zone only when its soil is actually dry, instead of on a fixed timer.
* Vacation watering: A full bucket per pump and a daily schedule keep the plants alive for weeks, and the run-time limit caps every run, so a switch that is left on cannot keep a pump going for hours.
* Greenhouse and seedlings: Give seed trays short, frequent runs and larger plants longer ones, and raise or lower the watering from your phone as the weather changes.
* Hydroponics and reservoirs: Run a circulation pump for a few minutes every hour, or top off a reservoir from a reserve tank on a schedule.
* Other small 12 V loads: The relays do not care what they switch. Within the same current and run-time limits, a channel can just as well drive a 12 V solenoid valve on a garden faucet, a small greenhouse fan or an aquarium air pump.

## Getting Started

Order the circuit board with the [Gerber archive](./Gerbers/Water_Pump_Control_Gerbers.zip), print the box from the [print files](./Parts), solder the components, wire the relay module to the carrier board and screw both into the base. Flash the [prebuilt firmware](./Binaries) to the XIAO ESP32-C6 over USB, plug in the 12 V adapter and allow new devices to join in Zigbee2MQTT or Home Assistant. Once the device has joined and the indicator LED inside the box has stopped blinking, connect the pumps, and the four switches are ready for your automations.

The [Water Pump Control Zigbee Device User Manual](./Water%20Pump%20Control.md) has the complete bill of materials with part links, step-by-step assembly instructions with photos, the firmware flashing procedure, the setup of the Zigbee2MQTT converter and the Home Assistant quirk, and the list of pumps, buckets and irrigation parts the device was tested with.

## Support

There are two support options:

* Free support: Use the [issues](https://github.com/ByteZoo-Automations/water-pump-control/issues) of this repository. They are answered on a best-effort basis, with no guaranteed response or resolution time (no SLA).
* Paid support: See [Support Options](https://github.com/ByteZoo-Automations/guides/blob/main/Guides/Support%20Options.md).

## Disclaimer

The Water Pump Control is a do-it-yourself design. The assembled device has not been tested or certified against any safety, radio or other regulatory standard. It is built for 12 V DC loads only: never connect household AC power to it. The device and its 12 V power adapter are not waterproof and must stay dry. The device is not a safety device: it cannot detect a leak, an overflow or an empty container, and its run-time limit ends a single run, not an automation that keeps switching a pump on. Set up the pumps, hoses and containers so that escaping water cannot cause damage. You build and use it at your own risk, and you are responsible for its safety and for its compliance with the laws that apply to you. The content of this repository is provided "as is", without warranty of any kind, under the [MIT License](./LICENSE.md). The prebuilt firmware contains third-party software under its own licenses, listed in [THIRD-PARTY-NOTICES.md](./THIRD-PARTY-NOTICES.md).

<!--- Category: Devices, Tags: Zigbee, Water Pump Control --->