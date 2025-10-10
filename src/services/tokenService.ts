import axios from "axios";
import { toast } from "react-toastify";

const API_BASE_URL = "https://narvas.3dservices.co.ug";
export async function getAllAvailableTokens() {
  try {
    const response = await axios.get(`${API_BASE_URL}/tokens`, {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });
    // console.log(".....Response from getAllAvailableTokens:", response);
    const data = response.data.data;
    if (response.status === 200) {
      //   console.log("Fetched all available tokens successfully:", data);
      return data; // Return data for further use
    } else {
      return [];
    }
  } catch (error) {}
}

export async function BuyClientTokens(
  tokenBuyer: string,
  token: string,
  quantity: string,
  phone: string
) {
  try {
    const data = {
      data: {
        token_buyer: tokenBuyer,
        token_uid: token,
        token_quantity: quantity,
        mobile_money_number: phone,
      },
    };
    const response = await axios.post(
      `${API_BASE_URL}/payments/tokens/buy`,
      data,
      {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }
    );
    const resData = response.data;
    console.log("BuyClientTokens Response:", resData);
    if (resData.status === "success") {
      //   toast.success('Token purchase initiated. Please complete payment.');
      // implement a polling mechanism here to check payment status

      //   await completeTokensPayment(resData.data.transaction_uid, 3, 60000);
      return resData;
    } else {
      return null;
    }
  } catch (error) {}
}

export async function fetchClientTokens(clientId: string) {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/tokens/${clientId}/balance`,
      {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }
    );
    const data = response.data.data;

    if (response.status === 200) {
      return data; // Return data for successful response
    } else {
      console.warn("Unexpected response:", data);
      return { status: "error", message: "Invalid response from server" }; // Return error object
    }
  } catch (error) {
    const errorMessage =
      typeof error === "object" && error !== null && "message" in error
        ? (error as { message?: string }).message
        : String(error);
    console.error("Error in fetchClientTokens:", errorMessage);
    return { status: "error", message: errorMessage }; // Return error object
  }
}
