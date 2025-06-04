import customAxios from "../custom-axios";

export async function createGeofence(
  geozoneName: String,
  geozoneDescription: String,
  geozonePoints: Array<any>,
  geozoneOwner: String
) {
  try {
    const geozoneData = {
      data: {
        geozone_name: geozoneName,
        geozone_decription: geozoneDescription,
        geozone_points: geozonePoints,
        geozone_owner: geozoneOwner,
      },
    };
    const response = await customAxios.post("geozones/create", geozoneData);
    if (response) {
      return response;
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}

export async function getGeozones(geozoneOwner: String) {
  try {
    const response = await customAxios.get(
      `geozones/${geozoneOwner}/list/inhouse/load`
    );
    if (response) {
      return response;
    } else {
      throw Error("Failed to get geozones");
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}

export async function updateGeozones(
  geozoneName: String,
  geozoneDescription: String,
  geozonePoints: Array<any>,
  geozoneId: String
) {
  const geozoneData = {
    data: {
      new_geozone_name: geozoneName,
      new_geozone_decription: geozoneDescription,
      new_geozone_points: geozonePoints,
    },
  };
  try {
    const response = await customAxios.put(
      `geozones/${geozoneId}/update`,
      geozoneData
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

export async function attachDevisesToGeozone(
  devices: Array<any>,
  geozoneId: String
) {
  const geozoneData = {
    data: {
      devices: devices,
    },
  };
  try {
    const response = await customAxios.post(
      `geozones/${geozoneId}/attach
`,
      geozoneData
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

export async function deleteGeozone(geozoneId: String) {
  try {
    const response = await customAxios.delete(`geozones/${geozoneId}/delete`);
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
  deviceId: String
) {
  try {
    const response = await customAxios.put(
      `geozones/${geozoneId}/detach/${deviceId}/action`,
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
export async function getGeofenceDevices(geozoneId: String) {
  try {
    const response = await customAxios.get(
      `geozones/devices/${geozoneId}/list`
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
