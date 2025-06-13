import customAxios from "../custom-axios";

export async function blockDevice(deviceImei: String) {
  const blockDeviceData = {
    data: {
      action: "block_billing",
      device_imei: deviceImei,
    },
  };
  try {
    const response = await customAxios.post("devices/action", blockDeviceData);
    if (response) {
      return response;
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}

export async function unlockDevice(deviceImei: String) {
  const blockDeviceData = {
    data: {
      action: "enable_billing",
      device_imei: deviceImei,
    },
  };
  try {
    const response = await customAxios.post("devices/action", blockDeviceData);
    if (response) {
      return response;
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}

export async function detachDevicesFromGeozone(
  geozoneId: String,
  deviceImei: String
) {
  // geozones/7ccf833d-a186-4b8a-af5e-c1c992972f6a/detach/350317174898480/action
  try {
    const response = await customAxios.put(
      `geozones/${geozoneId}/detach/${deviceImei}/action`,
      {}
    );
    if (response) {
      return response;
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}

export async function getUnitsGeofence(deviceId: String) {
  try {
    const response = await customAxios.get(`geozones/devices/${deviceId}/list`);
    if (response) {
      return response;
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}

export async function deleteDvice(deviceImei: String) {
  const deleteDeviceData = {
    data: {
      action: "delete",
      device_imei: deviceImei,
    },
  };
  try {
    const response = await customAxios.post("devices/action", deleteDeviceData);
    if (response) {
      return response;
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}

export async function updateDeviceProperties(
  device_imei: String,
  device_name: String,
  simcard: String,
  current_simcard: String,
  car_make: String,
  car_model: String,
  client: String,
  vin_number: String,
  car_type: String
) {
  try {
    const deviceData = {
      data: {
        device_imei,
        device_name,
        simcard: simcard,
        current_simcard: current_simcard,
        car_make,
        car_model,
        client,
        vin_number,
        car_type,
      },
    };
    const response = await customAxios.post(
      "devices/update/properties",
      deviceData
    );
    if (response) {
      return response;
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}

export async function detachDeviceFromEvents(
  deviceId: String,
  eventId: String
) {
  try {
    const response = await customAxios.put(
      `devices/${deviceId}/events/${eventId}/remove`,
      {}
    );
    if (response) {
      return response;
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}

export async function getDeviceEvents(deviceId: string) {
  try {
    const response = await customAxios.get(`devices/${deviceId}/events`);
    if (response) {
      return response;
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}
export async function getDeviceParameter(
  device_imei: string,
  parameter: string
) {
  try {
    const response = await customAxios.get(
      `/configurations/device/${device_imei}/config-data/${parameter}/element/load`
    );

    if (response) {
      return response;
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}
interface UpdateDeviceConfigData {
  device_imei: string;
  // add other properties if needed
}

export async function UpdateDeviceConfigs(updateData: UpdateDeviceConfigData) {
  const deviceConfig = {
    data: {
      device_imei: updateData.device_imei,
      custom_input1: "no-config",
      custom_input2: "no-config",
      custom_input3: "no-config",
      custom_input4: "no-config",
      ignition_detect: "5",
      engine_blocking: "enabled",
      driver_detection: "none",
      din1_work_time: "no-config",
      din2_work_time: "no-config",
      din3_work_time: "no-config",
      din4_work_time: "no-config",
      engine_rpm: "no-config",
      fuel_consumption: "no-config",
      fuel_level: "no-config",
      milage_reading: "no-config",
      state_of_change: "no-config",
      temperature_reading: "no-config",
      weight_reading: "no-config",
      ignition_formular: "no-config",
      din1_worktime_formular: "no-config",
      din2_worktime_formular: "no-config",
      din3_worktime_formular: "no-config",
      din4_worktime_formular: "no-config",
      fuel_consumption_formular: "no-config",
      fuel_level_formular: "no-config",
      milage_formular: "no-config",
      engine_rpm_formular: "no-config",
      state_of_change_formular: "no-config",
      temperature_formular: "no-config",
      weight_formular: "no-config",
      more_local_configs: [],
      custom_input1_formular: "no-config",
      custom_input2_formular: "no-config",
      custom_input3_formular: "no-config",
      custom_input4_formular: "no-config",
      refuel_litres_inminute: "no-config",
      minimum_refuel_litres: "no-config",
      refuel_settling_time: "no-config",
      refueling_speed: "no-config",
      read_drains_from_can: "no-config",
      enabled_refueling_speed: "no-config",
      milivolts: [300, 400, 500],
      volt_litres: [1, 2, 3],
    },
  };
  try {
    const response = await customAxios.post(
      `configurations/update`,
      deviceConfig
    );
    if (response) {
      return response;
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}

export function XirgoParameters_List() {
  const parameters = [
    "Select Source",
    "regtime",
    "sats",
    "speed",
    "course",
    "altitude",
    "lon",
    "lat",
    "avl_driver",
    "adc2",
    "adc6",
    "adc12",
    "adc16",
    "cell_id",
    "engine_hours",
    "f0",
    "f100",
    "f102",
    "f103",
    "lls_lvl_add1",
    "lls_lvl_add2",
    "lls_lvl_add3",
    "lls_lvl_add4",
    "lls_temp_add1",
    "lls_temp_add2",
    "lls_temp_add3",
    "lls_temp_add4",
    "can_taho",
    "dallas_id_end",
    "dallas_id_end_hex",
    "dallas_id_end_hex_raw",
    "engine_temp",
    "mcc",
    "mnc",
    "odo",
    "ta",
  ];

  // Return as an array of objects for use in select options
  const options = parameters.map((param) => ({
    value: param,
    label: param,
  }));

  // Dynamically generate IN-1 to IN-16
  for (let i = 1; i <= 16; i++) {
    options.push({
      value: `in${i}`,
      label: `IN-${i}`,
    });
  }

  return options;
}

export function TeltonikaConfigurations_List() {
  return [
    { "value": "", "label": "Select Source" },
    { "value": "239", "label": "Ignition" },
    { "value": "240", "label": "Movement" },
    { "value": "80", "label": "Data Mode" },
    { "value": "21", "label": "GSM Signal" },
    { "value": "200", "label": "Sleep Mode" },
    { "value": "69", "label": "GNSS Status" },
    { "value": "181", "label": "GNSS PDOP" },
    { "value": "182", "label": "GNSS HDOP" },
    { "value": "66", "label": "External Voltage" },
    { "value": "24", "label": "Speed" },
    { "value": "205", "label": "GSM Cell ID" },
    { "value": "206", "label": "GSM Area Code" },
    { "value": "67", "label": "Battery Voltage" },
    { "value": "68", "label": "Battery Current" },
    { "value": "241", "label": "Active GSM Operator" },
    { "value": "199", "label": "Trip Odometer" },
    { "value": "16", "label": "Total Odometer" },
    { "value": "1", "label": "Digital Input 1" },
    { "value": "9", "label": "Analog Input 1" },
    { "value": "179", "label": "Digital Output 1" },
    { "value": "12", "label": "Fuel Used GPS" },
    { "value": "13", "label": "Fuel Rate GPS" },
    { "value": "17", "label": "Axis X" },
    { "value": "18", "label": "Axis Y" },
    { "value": "19", "label": "Axis Z" },
    { "value": "11", "label": "ICCID1" },
    { "value": "10", "label": "SD Status" },
    { "value": "2", "label": "Digital Input 2" },
    { "value": "3", "label": "Digital Input 3" },
    { "value": "6", "label": "Analog Input 2" },
    { "value": "180", "label": "Digital Output 2" },
    { "value": "72", "label": "Dallas Temperature 1" },
    { "value": "73", "label": "Dallas Temperature 2" },
    { "value": "74", "label": "Dallas Temperature 3" },
    { "value": "75", "label": "Dallas Temperature 4" },
    { "value": "76", "label": "Dallas Temperature ID 1" },
    { "value": "77", "label": "Dallas Temperature ID 2" },
    { "value": "79", "label": "Dallas Temperature ID 3" },
    { "value": "71", "label": "Dallas Temperature ID 4" },
    { "value": "78", "label": "iButton" },
    { "value": "207", "label": "RFID" },
    { "value": "201", "label": "LLS 1 Fuel Level" },
    { "value": "202", "label": "LLS 1 Temperature" },
    { "value": "203", "label": "LLS 2 Fuel Level" },
    { "value": "204", "label": "LLS 2 Temperature" },
    { "value": "210", "label": "LLS 3 Fuel Level" },
    { "value": "211", "label": "LLS 3 Temperature" },
    { "value": "212", "label": "LLS 4 Fuel Level" },
    { "value": "213", "label": "LLS 4 Temperature" },
    { "value": "214", "label": "LLS 5 Fuel Level" },
    { "value": "215", "label": "LLS 5 Temperature" },
    { "value": "15", "label": "Eco Score" },
    { "value": "113", "label": "Battery Level" },
    { "value": "238", "label": "User ID" },
    { "value": "237", "label": "Network Type" },
    { "value": "4", "label": "Pulse Counter Din1" },
    { "value": "5", "label": "Pulse Counter Din2" },
    { "value": "263", "label": "BT Status" },
    { "value": "264", "label": "Barcode ID" },
    { "value": "303", "label": "Instant Movement" },
    { "value": "327", "label": "UL202-02 Sensor Fuel level" },
    { "value": "483", "label": "UL202-02 Sensor Status" },
    { "value": "380", "label": "Digital output 3" },
    { "value": "381", "label": "Ground Sense" },
    { "value": "387", "label": "ISO6709 Coordinates" },
    { "value": "636", "label": "UMTS/LTE Cell ID" },
    { "value": "403", "label": "Driver Name" },
    { "value": "404", "label": "Driver card license type" },
    { "value": "405", "label": "Driver Gender" },
    { "value": "406", "label": "Driver Card ID" },
    { "value": "407", "label": "Driver card expiration date" },
    { "value": "408", "label": "Driver Card place of issue" },
    { "value": "409", "label": "Driver Status Event" },
    { "value": "329", "label": "AIN Speed" },
    { "value": "500", "label": "MSP500 vendor name" },
    { "value": "501", "label": "MSP500 vehicle number" },
    { "value": "502", "label": "MSP500 speed sensor" },
    { "value": "637", "label": "Wake Reason" },
    { "value": "10800", "label": "EYE Temperature 1" },
    { "value": "10801", "label": "EYE Temperature 2" },
    { "value": "10802", "label": "EYE Temperature 3" },
    { "value": "10803", "label": "EYE Temperature 4" },
    { "value": "10804", "label": "EYE Humidity 1" },
    { "value": "10805", "label": "EYE Humidity 2" },
    { "value": "10806", "label": "EYE Humidity 3" },
    { "value": "10807", "label": "EYE Humidity 4" },
    { "value": "10808", "label": "EYE Magnet 1" },
    { "value": "10809", "label": "EYE Magnet 2" },
    { "value": "10810", "label": "EYE Magnet 3" },
    { "value": "10811", "label": "EYE Magnet 4" },
    { "value": "155", "label": "Geofence zone 01" },
    { "value": "156", "label": "Geofence zone 02" },
    { "value": "157", "label": "Geofence zone 03" },
    { "value": "158", "label": "Geofence zone 04" },
    { "value": "159", "label": "Geofence zone 05" },
    { "value": "61", "label": "Geofence zone 06" },
    { "value": "62", "label": "Geofence zone 07" },
    { "value": "63", "label": "Geofence zone 08" },
    { "value": "64", "label": "Geofence zone 09" },
    { "value": "65", "label": "Geofence zone 10" },
    { "value": "70", "label": "Geofence zone 11" },
    { "value": "88", "label": "Geofence zone 12" },
    { "value": "91", "label": "Geofence zone 13" },
    { "value": "92", "label": "Geofence zone 14" },
    { "value": "93", "label": "Geofence zone 15" },
    { "value": "94", "label": "Geofence zone 16" },
    { "value": "95", "label": "Geofence zone 17" },
    { "value": "96", "label": "Geofence zone 18" },
    { "value": "97", "label": "Geofence zone 19" },
    { "value": "98", "label": "Geofence zone 20" },
    { "value": "99", "label": "Geofence zone 21" },
    { "value": "153", "label": "Geofence zone 22" },
    { "value": "154", "label": "Geofence zone 23" },
    { "value": "190", "label": "Geofence zone 24" },
    { "value": "191", "label": "Geofence zone 25" },
    { "value": "192", "label": "Geofence zone 26" },
    { "value": "193", "label": "Geofence zone 27" },
    { "value": "194", "label": "Geofence zone 28" },
    { "value": "195", "label": "Geofence zone 29" },
    { "value": "196", "label": "Geofence zone 30" },
    { "value": "197", "label": "Geofence zone 31" },
    { "value": "198", "label": "Geofence zone 32" },
    { "value": "208", "label": "Geofence zone 33" },
    { "value": "209", "label": "Geofence zone 34" },
    { "value": "216", "label": "Geofence zone 35" },
    { "value": "217", "label": "Geofence zone 36" },
    { "value": "218", "label": "Geofence zone 37" },
    { "value": "219", "label": "Geofence zone 38" },
    { "value": "220", "label": "Geofence zone 39" },
    { "value": "221", "label": "Geofence zone 40" },
    { "value": "222", "label": "Geofence zone 41" },
    { "value": "223", "label": "Geofence zone 42" },
    { "value": "224", "label": "Geofence zone 43" },
    { "value": "225", "label": "Geofence zone 44" },
    { "value": "226", "label": "Geofence zone 45" },
    { "value": "227", "label": "Geofence zone 46" },
    { "value": "228", "label": "Geofence zone 47" },
    { "value": "229", "label": "Geofence zone 48" },
    { "value": "230", "label": "Geofence zone 49" },
    { "value": "231", "label": "Geofence zone 50" },
    { "value": "175", "label": "Auto Geofence" },
    { "value": "250", "label": "Trip" },
    { "value": "255", "label": "Over Speeding" },
    { "value": "257", "label": "Crash trace data" },
    { "value": "285", "label": "Blood alcohol content" },
    { "value": "251", "label": "Idling" },
    { "value": "253", "label": "Green driving type" },
    { "value": "246", "label": "Towing" },
    { "value": "252", "label": "Unplug" },
    { "value": "247", "label": "Crash detection" },
    { "value": "248", "label": "Immobilizer" },
    { "value": "254", "label": "Green Driving Value" },
    { "value": "249", "label": "Jamming" },
    { "value": "14", "label": "ICCID2" },
    { "value": "243", "label": "Green driving event duration" },
    { "value": "236", "label": "Alarm" },
    { "value": "258", "label": "EcoMaximum" },
    { "value": "259", "label": "EcoAverage" },
    { "value": "260", "label": "EcoDuration" },
    { "value": "283", "label": "Driving State" },
    { "value": "284", "label": "Driving Records" },
    { "value": "391", "label": "Private mode" },
    { "value": "317", "label": "Crash event counter" },
    { "value": "449", "label": "Ignition On Counter" },
    { "value": "256", "label": "VIN" },
    { "value": "30", "label": "Number of DTC" },
    { "value": "31", "label": "Engine Load" },
    { "value": "32", "label": "Coolant Temperature" },
    { "value": "33", "label": "Short Fuel Trim" },
    { "value": "34", "label": "Fuel pressure" },
    { "value": "35", "label": "Intake MAP" },
    { "value": "36", "label": "Engine RPM" },
    { "value": "37", "label": "Vehicle Speed" },
    { "value": "38", "label": "Timing Advance" },
    { "value": "39", "label": "Intake Air Temperature" },
    { "value": "40", "label": "MAF" },
    { "value": "41", "label": "Throttle Position" },
    { "value": "42", "label": "Runtime since engine start" },
    { "value": "43", "label": "Distance Traveled MIL On" },
    { "value": "44", "label": "Relative Fuel Rail Pressure" },
    { "value": "45", "label": "Direct Fuel Rail Pressure" },
    { "value": "46", "label": "Commanded EGR" },
    { "value": "47", "label": "EGR Error" },
    { "value": "48", "label": "Fuel Level" },
    { "value": "49", "label": "Distance Since Codes Clear" },
    { "value": "50", "label": "Barometic Pressure" },
    { "value": "51", "label": "Control Module Voltage" },
    { "value": "52", "label": "Absolute Load Value" },
    { "value": "759", "label": "Fuel Type" },
    { "value": "53", "label": "Ambient Air Temperature" },
    { "value": "54", "label": "Time Run With MIL On" },
    { "value": "55", "label": "Time Since Codes Cleared" },
    { "value": "56", "label": "Absolute Fuel Rail Pressure" },
    { "value": "57", "label": "Hybrid battery pack life" },
    { "value": "58", "label": "Engine Oil Temperature" },
    { "value": "59", "label": "Fuel injection timing" },
    { "value": "540", "label": "Throttle position group" },
    { "value": "541", "label": "Commanded Equivalence R" },
    { "value": "542", "label": "Intake MAP 2 bytes" },
    { "value": "543", "label": "Hybrid System Voltage" },
    { "value": "544", "label": "Hybrid System Current" },
    { "value": "281", "label": "Fault Codes" },
    { "value": "60", "label": "Fuel Rate" },
    { "value": "389", "label": "OBD OEM Total Mileage" },
    { "value": "390", "label": "OBD OEM Fuel Level" },
    { "value": "402", "label": "OEM Distance Until Service" },
    { "value": "410", "label": "OEM Battery charge state" },
    { "value": "411", "label": "OEM Battery charge level" },
    { "value": "412", "label": "OEM Battery power consumption" },
    { "value": "755", "label": "OEM Remaining distance" },
    { "value": "1151", "label": "OEM Battery State Of Health" },
    { "value": "1152", "label": "OEM Battery Temperature" },
    { "value": "385", "label": "Beacon" },
    { "value": "548", "label": "Advanced BLE Beacon data" },
    { "value": "25", "label": "BLE Temperature #1" },
    { "value": "26", "label": "BLE Temperature #2" },
    { "value": "27", "label": "BLE Temperature #3" },
    { "value": "28", "label": "BLE Temperature #4" },
    { "value": "29", "label": "BLE Battery #1" },
    { "value": "20", "label": "BLE Battery #2" },
    { "value": "22", "label": "BLE Battery #3" },
    { "value": "23", "label": "BLE Battery #4" },
    { "value": "86", "label": "BLE Humidity #1" },
    { "value": "104", "label": "BLE Humidity #2" },
    { "value": "106", "label": "BLE Humidity #3" },
    { "value": "108", "label": "BLE Humidity #4" },
    { "value": "270", "label": "BLE Fuel Level #1" },
    { "value": "273", "label": "BLE Fuel Level #2" },
    { "value": "276", "label": "BLE Fuel Level #3" },
    { "value": "279", "label": "BLE Fuel Level #4" },
    { "value": "306", "label": "BLE Fuel Frequency #1" },
    { "value": "307", "label": "BLE Fuel Frequency #2" },
    { "value": "308", "label": "BLE Fuel Frequency #3" },
    { "value": "309", "label": "BLE Fuel Frequency #4" },
    { "value": "335", "label": "BLE Luminosity #1" },
    { "value": "336", "label": "BLE Luminosity #2" },
    { "value": "337", "label": "BLE Luminosity #3" },
    { "value": "338", "label": "BLE Luminosity #4" },
    { "value": "331", "label": "BLE 1 Custom #1" },
    { "value": "463", "label": "BLE 1 Custom #2" },
    { "value": "464", "label": "BLE 1 Custom #3" },
    { "value": "465", "label": "BLE 1 Custom #4" },
    { "value": "466", "label": "BLE 1 Custom #5" },
    { "value": "332", "label": "BLE 2 Custom #1" },
    { "value": "467", "label": "BLE 2 Custom #2" },
    { "value": "468", "label": "BLE 2 Custom #3" },
    { "value": "469", "label": "BLE 2 Custom #4" },
    { "value": "470", "label": "BLE 2 Custom #5" },
    { "value": "333", "label": "BLE 3 Custom #1" },
    { "value": "471", "label": "BLE 3 Custom #2" },
    { "value": "472", "label": "BLE 3 Custom #3" },
    { "value": "473", "label": "BLE 3 Custom #4" },
    { "value": "474", "label": "BLE 3 Custom #5" },
    { "value": "334", "label": "BLE 4 Custom #1" },
    { "value": "475", "label": "BLE 4 Custom #2" },
    { "value": "476", "label": "BLE 4 Custom #3" },
    { "value": "477", "label": "BLE 4 Custom #4" },
    { "value": "478", "label": "BLE 4 Custom #5" },
    { "value": "81", "label": "Vehicle Speed" },
    { "value": "82", "label": "Accelerator Pedal Position" },
    { "value": "83", "label": "Fuel Consumed" },
    { "value": "84", "label": "Fuel Level" },
    { "value": "85", "label": "Engine RPM" },
    { "value": "87", "label": "Total Mileage" },
    { "value": "89", "label": "Fuel level" },
    { "value": "90", "label": "Door Status" },
    { "value": "100", "label": "Program Number" },
    { "value": "101", "label": "Module ID 8B" },
    { "value": "388", "label": "Module ID 17B" },
    { "value": "102", "label": "Engine Worktime" },
    { "value": "103", "label": "Engine Worktime (counted)" },
    { "value": "105", "label": "Total Mileage (counted)" },
    { "value": "107", "label": "Fuel Consumed (counted)" },
    { "value": "110", "label": "Fuel Rate" },
    { "value": "111", "label": "AdBlue Level" },
    { "value": "112", "label": "AdBlue Level" },
    { "value": "114", "label": "Engine Load" },
    { "value": "115", "label": "Engine Temperature" },
    { "value": "118", "label": "Axle 1 Load" },
    { "value": "119", "label": "Axle 2 Load" },
    { "value": "120", "label": "Axle 3 Load" },
    { "value": "121", "label": "Axle 4 Load" },
    { "value": "122", "label": "Axle 5 Load" },
    { "value": "123", "label": "Control State Flags" },
    { "value": "124", "label": "Agricultural Machinery Flags" },
    { "value": "125", "label": "Harvesting Time" },
    { "value": "126", "label": "Area of Harvest" },
    { "value": "127", "label": "Mowing Efficiency" },
    { "value": "128", "label": "Grain Mown Volume" },
    { "value": "129", "label": "Grain Moisture" },
    { "value": "130", "label": "Harvesting Drum RPM" },
    { "value": "131", "label": "Gap Under Harvesting Drum" },
    { "value": "132", "label": "Security State Flags" },
    { "value": "133", "label": "Tachograph Total Vehicle Distance" },
    { "value": "134", "label": "Trip Distance" },
    { "value": "135", "label": "Tachograph Vehicle Speed" },
    { "value": "136", "label": "Tacho Driver Card Presence" },
    { "value": "137", "label": "Driver 1 States" },
    { "value": "138", "label": "Driver 2 States" },
    { "value": "139", "label": "Driver 1 Continuous Driving Time" },
    { "value": "140", "label": "Driver 2 Continuous Driving Time" },
    { "value": "141", "label": "Driver 1 Cumulative Break Time" },
    { "value": "142", "label": "Driver 2 Cumulative Break Time" },
    { "value": "143", "label": "Driver 1 Selected Activity Duration" },
    { "value": "144", "label": "Driver 2 Selected Activity Duration" },
    { "value": "145", "label": "Driver 1 Cumulative Driving Time" },
    { "value": "146", "label": "Driver 2 Cumulative Driving Time" },
    { "value": "147", "label": "Driver 1 ID High" },
    { "value": "148", "label": "Driver 1 ID Low" },
    { "value": "149", "label": "Driver 2 ID High" },
    { "value": "150", "label": "Driver 2 ID Low" },
    { "value": "151", "label": "Battery Temperature" },
    { "value": "152", "label": "HV Battery Level" },
    { "value": "160", "label": "DTC Faults" },
    { "value": "161", "label": "Slope of Arm" },
    { "value": "162", "label": "Rotation of Arm" },
    { "value": "163", "label": "Eject of Arm" },
    { "value": "164", "label": "Horizontal Distance Arm Vehicle" },
    { "value": "165", "label": "Height Arm Above Ground" },
    { "value": "166", "label": "Drill RPM" },
    { "value": "167", "label": "Amount Of Spread Salt Square Meter" },
    { "value": "168", "label": "Battery Voltage" },
    { "value": "169", "label": "Amount Of Spread Fine Grained Salt" },
    { "value": "170", "label": "Amount Of Coarse Grained Salt" },
    { "value": "171", "label": "Amount Of Spread DiMix" },
    { "value": "172", "label": "Amount Of Spread Coarse Grained Calcium" },
    { "value": "173", "label": "Amount Of Spread Calcium Chloride" },
    { "value": "174", "label": "Amount Of Spread Sodium Chloride" },
    { "value": "176", "label": "Amount Of Spread Magnesium Chloride" },
    { "value": "177", "label": "Amount Of Spread Gravel" },
    { "value": "178", "label": "Amount Of Spread Sand" },
    { "value": "183", "label": "Width Pouring Left" },
    { "value": "184", "label": "Width Pouring Right" },
    { "value": "185", "label": "Salt Spreader Working Hours" },
    { "value": "186", "label": "Distance During Salting" },
    { "value": "187", "label": "Load Weight" },
    { "value": "188", "label": "Retarder Load" },
    { "value": "189", "label": "Cruise Time" },
    { "value": "232", "label": "CNG Status" },
    { "value": "233", "label": "CNG Used" },
    { "value": "234", "label": "CNG Level" },
    { "value": "235", "label": "Oil Level" },
    { "value": "304", "label": "Vehicles Range On Battery" },
    { "value": "305", "label": "Vehicles Range On Additional Fuel" },
    { "value": "325", "label": "VIN" },
    { "value": "282", "label": "Fault Codes" },
    { "value": "517", "label": "Security State Flags P4" },
    { "value": "518", "label": "Control State Flags P4" },
    { "value": "519", "label": "Indicator State Flags P4" },
    { "value": "520", "label": "Agricultural State Flags P4" },
    { "value": "521", "label": "Utility State Flags P4" },
    { "value": "522", "label": "Cistern State Flags P4" },
    { "value": "855", "label": "LNG Used" },
    { "value": "856", "label": "LNG Used (counted)" },
    { "value": "857", "label": "LNG Level" },
    { "value": "858", "label": "LNG Level" },
    { "value": "1100", "label": "Total LPG Used" },
    { "value": "1101", "label": "Total LPG Used Counted" },
    { "value": "1102", "label": "LPG Level Proc" },
    { "value": "1103", "label": "LPG Level Liters" },
    { "value": "898", "label": "SSF Ignition" },
    { "value": "652", "label": "SSF KeyInIgnitionLock" },
    { "value": "899", "label": "SSF Webasto" },
    { "value": "900", "label": "SSF Engine Working" },
    { "value": "901", "label": "SSF Standalone Engine" },
    { "value": "902", "label": "SSF Ready To Drive" },
    { "value": "903", "label": "SSF Engine Working On CNG" },
    { "value": "904", "label": "SSF Work Mode" },
    { "value": "905", "label": "SSF Operator" },
    { "value": "906", "label": "SSF Interlock" },
    { "value": "907", "label": "SSF Engine Lock Active" },
    { "value": "908", "label": "SSF Request To Lock Engine" },
    { "value": "653", "label": "SSF Handbrake Is Active" },
    { "value": "910", "label": "SSF Footbrake Is Active" },
    { "value": "911", "label": "SSF Clutch Pushed" },
    { "value": "912", "label": "SSF Hazard Warning Lights" },
    { "value": "654", "label": "SSF Front Left Door Open" },
    { "value": "655", "label": "SSF Front Right Door Open" },
    { "value": "656", "label": "SSF Rear Left Door Open" },
    { "value": "657", "label": "SSF Rear Right Door Open" },
    { "value": "658", "label": "SSF Trunk Door Open" },
    { "value": "913", "label": "SSF Engine Cover Open" },
    { "value": "909", "label": "SSF Roof Open" },
    { "value": "914", "label": "SSF Charging Wire Plugged" },
    { "value": "915", "label": "SSF Batttery Charging" },
    { "value": "916", "label": "SSF Electric Engine State" },
    { "value": "917", "label": "SSF Car Closed Factory Remote" },
    { "value": "662", "label": "SSF Car Is Closed" },
    { "value": "918", "label": "SSF Factory Alarm Actuated" },
    { "value": "919", "label": "SSF Factory Alarm Emulated" },
    { "value": "920", "label": "SSF Signal Close Factory Remote" },
    { "value": "921", "label": "SSF Signal Open Factory Remote" },
    { "value": "922", "label": "SSF Rearming Signal" },
    { "value": "923", "label": "SSF Trunk Door Opened Factory Remote" },
    { "value": "924", "label": "SSF CAN Module In Sleep" },
    { "value": "925", "label": "SSF Factory Remote 3x" },
    { "value": "926", "label": "SSF Factory Armed" },
    { "value": "660", "label": "SSF Parking Gear Active (automatic gear box)" },
    { "value": "661", "label": "SSF Reverse Gear Active" },
    { "value": "659", "label": "SSF Neutral Gear Active (automatic gear box)" },
    { "value": "927", "label": "SSF Drive Is Active (automatic gear box)" },
    { "value": "1083", "label": "SSF Engine Working On Dual Fuel" },
    { "value": "1084", "label": "SSF Engine Working On LPG" },
    { "value": "928", "label": "CSF Parking Lights" },
    { "value": "929", "label": "CSF Dipped Head lights" },
    { "value": "930", "label": "CSF Full Beam Headlights" },
    { "value": "931", "label": "CSF Rear Fog Lights" },
    { "value": "932", "label": "CSF Front Fog Lights" },
    { "value": "933", "label": "CSF Additional Front Lights" },
    { "value": "934", "label": "CSF Additional Rear Lights" },
    { "value": "935", "label": "CSF Light Signal" },
    { "value": "936", "label": "CSF Air Conditioning" },
    { "value": "937", "label": "CSF Cruise Control" },
    { "value": "938", "label": "CSF Automatic Retarder" },
    { "value": "939", "label": "CSF Manual Retarder" },
    { "value": "940", "label": "CSF Driver's Seatbelt Fastened" },
    { "value": "941", "label": "CSF Front Driver's Seatbelt Fastened" },
    { "value": "942", "label": "CSF Left Driver's Seatbelt Fastened" },
    { "value": "943", "label": "CSF Right Driver's Seatbelt Fastened" },
    { "value": "944", "label": "CSF Centre Driver's Seatbelt Fastened" },
    { "value": "945", "label": "CSF Front Passenger Present" },
    { "value": "946", "label": "CSF PTO" },
    { "value": "947", "label": "CSF Front Differential Locked" },
    { "value": "948", "label": "CSF Rear Differential Locked" },
    { "value": "949", "label": "CSF Central Differential 4HI Locked" },
    { "value": "950", "label": "CSF Rear Differential 4LO Locked" },
    { "value": "951", "label": "CSF Trailer Axle 1 Lift Active" },
    { "value": "952", "label": "CSF Trailer Axle 2 Lift Active" },
    { "value": "1085", "label": "CSF Trailer Connected" },
    { "value": "1086", "label": "CSF Start Stop System Inactive" },
    { "value": "953", "label": "ISF Check Engine Indicator" },
    { "value": "954", "label": "ISF ABS Indicator" },
    { "value": "955", "label": "ISF ESP Indicator" },
    { "value": "956", "label": "ISF ESP Turned Off" },
    { "value": "957", "label": "ISF Stop Indicator" },
    { "value": "958", "label": "ISF Oil Level Indicator" },
    { "value": "959", "label": "ISF Coolant liquid level" },
    { "value": "960", "label": "ISF Battery Not Charging Indicator" },
    { "value": "961", "label": "ISF Handbrake System Indicator" },
    { "value": "962", "label": "ISF AIRBAG Indicator" },
    { "value": "963", "label": "ISF EPS Indicator" },
    { "value": "964", "label": "ISF Warning Indicator" },
    { "value": "965", "label": "ISF Lights Failure Indicator" },
    { "value": "966", "label": "ISF Low Tire Pressure Indicator" },
    { "value": "967", "label": "ISF Wear Of Brake Pads Indicator" },
    { "value": "968", "label": "ISF Low Fuel Level Indicator" },
    { "value": "969", "label": "ISF Maintenence required Indicator" },
    { "value": "970", "label": "ISF Glow Plug Indicator" },
    { "value": "971", "label": "ISF FAP Indicator" },
    { "value": "972", "label": "ISF EPC (Electronic Power Control) Indicator" },
    { "value": "973", "label": "ISF Clogged Engine Oil Filter Indicator" },
    { "value": "974", "label": "ISF Low Engine Oil Pressure Indicator" },
    { "value": "975", "label": "ISF Too High Engine Oil Temperature Indicator" },
    { "value": "976", "label": "ISF Low Coolant Level Indicator" },
    { "value": "977", "label": "ISF Clogged Hydraulic System Oil filter Indicator" },
    { "value": "978", "label": "ISF Hydraulic System Low Pressure Indicator" },
    { "value": "979", "label": "ISF Hydraulic Oil Low Level Indicator" },
    { "value": "980", "label": "ISF Hydraulic System High Temperature Indicator" },
    { "value": "981", "label": "ISF Oil Overflow In Hydraulic Chamber Indicator" },
    { "value": "982", "label": "ISF Clogged Air Filter Indicator" },
    { "value": "983", "label": "ISF Clogged Fuel Filter Indicator" },
    { "value": "984", "label": "ISF Water in Fuel Indicator" },
    { "value": "985", "label": "ISF Clogged Brake System Filter Indicator" },
    { "value": "986", "label": "ISF Low Washer Fluid Level Indicator" },
    { "value": "987", "label": "ISF Low AdBlue Level Indicator" },
    { "value": "988", "label": "ISF Low Trailer Tyre Pressure Indicator" },
    { "value": "989", "label": "ISF Wear Of Trailer Brake Lining Indicator" },
    { "value": "990", "label": "ISF High Trailer Brake Temperature Indicator" },
    { "value": "991", "label": "ISF Incorrect Trailer Pneumatic Supply Indicator" },
    { "value": "992", "label": "ISF Low CNG Level Indicator" }
    
  ];
}
