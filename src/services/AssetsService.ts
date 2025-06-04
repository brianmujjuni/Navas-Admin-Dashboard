import customAxios from "../custom-axios";
import { getCookie } from "./UserService";

export async function createAsset(
  asset_model: string,
  unit_vendor: string,
  unit_imei: string,
  client: string,
  service_provider: string
) {
  try {
    console.log(
      `Creating asset with model: ${asset_model}, vendor: ${unit_vendor}, imei: ${unit_imei}, client: ${client}, service provider: ${service_provider}`
    );
    // Ensure all parameters are provided
    if (
      !asset_model ||
      !unit_vendor ||
      !unit_imei ||
      !client ||
      !service_provider
    ) {
      throw new Error("All parameters are required to create an asset.");
    }
    // Prepare the data object for the request
    const deviceData = {
      data: {
        asset_model: asset_model,
        unit_vendor: unit_vendor,
        unit_imei: unit_imei,
        client: client,
        service_provider: service_provider,
      },
    };
    const response = await customAxios.post(`devices/create`, deviceData);
    if (response) {
      return response;
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}

export async function fecthAssets() {
  try {
    const assetParams = {
      data: {
        data_level: "inhouse",
        account_uid: getCookie("_stl_ggl_ctp") || "",
      },
    };
    const response = await customAxios.post(`devices/all`, assetParams);
    if (response) {
      return response;
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}

export async function saveSimCard(
  telecom: string,
  simcard_number: string,
  simcard_owner: string,
  simcard_owner_parent: string
) {
  // Ensure all parameters are provided
  if (!telecom || !simcard_number) {
    throw new Error("Both telecom and simcard number are required.");
  }
  try {
    const deviceData = {
      data: {
        telecom: telecom,
        simcard_number: simcard_number,
        simcard_owner: simcard_owner,
        simcard_owner_parent: simcard_owner_parent,
      },
    };
    const response = await customAxios.post(
      `devices/simcards/create`,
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

export async function fetchSimCards() {
  try {
    const response = await customAxios.get(`devices/simcards/all`);
    if (response) {
      return response;
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}

export async function deleteSimCard(simcard_uid: string) {
  try {
    const response = await customAxios.delete(
      `devices/simcards/${simcard_uid}/delete`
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

export async function updateSimCard(
  simcard_uid: string,
  simcard_number: string,
  telecom: string
) {
  try {
    const deviceData = {
      data: {
        simcard_uid: simcard_uid,
        simcard_number: simcard_number,
        telecom: telecom,
      },
    };
    const response = await customAxios.put(
      `devices/simcards/${simcard_uid}/update`,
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
