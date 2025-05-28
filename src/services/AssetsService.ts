import customAxios from "../custom-axios";

export async function createAsset() {
  try {
    const deviceData = {
      data: {
        asset_model: "hcv5",
        unit_vendor: "ruptela",
        unit_imei: "863192057866668",
        client: "0200290243",
        service_provider: "NTI5NjAwODAxMTI2MjIyODA=",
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
    const response = await customAxios.post(`devices/simcards/create`, deviceData);
    if (response) {
      return response;
    }
  } catch (error) {
    throw Error(`err: ${(error as any).message}`);
  }
}
