import customAxios from "../custom-axios";

export async function blockDevice() {
  const blockDeviceData = {
    data: {
      action: "block_billing",
      device_imei: "863192057866668",
    },
  };
  try {
    const response = await customAxios.post("devices/action", blockDeviceData);
    if (response) {
      return response;
    }
  } catch (error) {
    throw Error(`err: ${(error as any).message}`);
  }
}
