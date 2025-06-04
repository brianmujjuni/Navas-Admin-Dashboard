import customAxios from "../custom-axios";
import { getCookie } from "./UserService";

export async function getClients() {
    const clientId = getCookie("_stl_ggl_ctp") || ""
  try {
    const response = await customAxios.get(`clients/${clientId}/all`);

    if (response) {
      return response;
    } else {
      throw Error("Failed to get clients");
    }
  } catch (error) {
   if (
          typeof error === "object" &&
          error !== null &&
          "response" in error
        ) {
          throw Error(`${(error as any).response.data.message}`);
        }
  }
}

export async function createNewClient(
  clientName: string,
  clientEmail: string,
  clientOwner: string
) {
  try {
    const clientData = {
      data: {
        client_name: clientName,
        client_email: clientEmail,
        client_owner: clientOwner,
      },
    };
    const response = await customAxios.post(`clients/create`, clientData);
    if (response) {
      return response;
    }
  } catch (error) {
    if (
          typeof error === "object" &&
          error !== null &&
          "response" in error
        ) {
          throw Error(`${(error as any).response.data.message}`);
        }
  }
}
