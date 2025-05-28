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
    throw Error(`err: ${(error as any).message}`);
  }
}

export async function fecthAssets() {
  try {
    const assetParams = {
      data: {
        data_level: "service_provider",
        account_uid: getCookie("_stl_ggl_ctp") || "",
      },
    };
    const response = await customAxios.post(`devices/assets`, assetParams);
    if (response) {
      return response;
    }
  } catch (error) {
    throw Error(`err: ${(error as any).message}`);
  }
}

export async function createSimCard() {
  try {
    const deviceData = {
      data: {
        telecom: "mtn_ke",
        simcard_number: "254788575166",
        simcard_owner: "MTU2Njc0MzM3MzA0OTc5MzE=",
        simcard_owner_parent: "sentinel",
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
    throw Error(`err: ${(error as any).message}`);
  }
}
