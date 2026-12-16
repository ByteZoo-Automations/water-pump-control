import { deviceEndpoints, binary, identify } from "zigbee-herdsman-converters/lib/modernExtend";

// Constants
const NUMBER_OF_PUMPS = 4;
const PUMP_ICON = 'mdi:water-pump';
const endpointMapping = Object.fromEntries(Array.from({ length: NUMBER_OF_PUMPS }, (_, i) => [`pump_${i + 1}`, i + 1]));
const endpointMappingNames = Object.keys(endpointMapping);

// Pump state control (one Binary Output endpoint per pump)
const pumpState = (endpointName, index) => {
    const extend = binary({
        name: 'state',
        cluster: 'genBinaryOutput',
        attribute: 'presentValue',
        label: `Pump ${index + 1}`,
        description: `Pump ${index + 1} on/off (the device enforces its own run-time and concurrency limits)`,
        endpointName: endpointName,
        valueOn: ['ON', 1],
        valueOff: ['OFF', 0],
        access: 'ALL',
        reporting: {
            min: 0,
            max: 900,
            change: 1
        },
    });
    // binary() takes no 'homeassistant' argument yet, so set the Home Assistant icon on the expose itself
    for (const expose of extend.exposes) {
        expose.withHomeAssistant({ icon: PUMP_ICON });
    }
    return extend;
};

// Zigbee2MQTT names a Home Assistant entity "<label> <endpoint name>" ("Pump 1 pump_1"); keep only the label ("Pump 1")
const removeEndpointNameFromEntityName = (payload) => {
    const endpointName = endpointMappingNames.find((name) => typeof payload.name === 'string' && payload.name.endsWith(` ${name}`));
    if (endpointName) {
        payload.name = payload.name.slice(0, -(endpointName.length + 1));
    }
};

// Default Export
export default {
    zigbeeModel: ["WaterPumpControl"],
    model: "WaterPumpControl",
    vendor: "ByteZoo.com",
    description: "Water Pump Control Zigbee Device",
    meta: {
        overrideHaDiscoveryPayload: removeEndpointNameFromEntityName,
    },
    extend: [
        deviceEndpoints({ endpoints: endpointMapping }),
        ...endpointMappingNames.map(pumpState),
        identify(), // Identify button with the option identify_timeout: the built-in LED blinks
    ],
};