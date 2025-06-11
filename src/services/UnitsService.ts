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
export async function UpdateDeviceConfigs() {
  const deviceConfig = {
    data: {
      device_imei: "865291046450663",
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
