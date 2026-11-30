from zhaquirks.builder import QuirkBuilder

# ZHA quirk (v2) for the Water Pump Control Zigbee Device
#
# ZHA creates the four pump switches itself from the Binary Output clusters and names them after the
# descriptions set by the firmware ("Pump 1" to "Pump 4"), so the quirk only sets the device name.
# Do not add prevent_default_entity_creation() for the Binary Output cluster: it also removes switches
# added by the quirk on the same endpoint and cluster, which leaves the device without any switch.

MANUFACTURER = "ByteZoo.com"
MODEL = "WaterPumpControl"

builder = QuirkBuilder(MANUFACTURER, MODEL).friendly_name(model="Water Pump Control", manufacturer=MANUFACTURER)
builder.add_to_registry()
