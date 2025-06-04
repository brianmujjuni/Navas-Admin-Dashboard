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
