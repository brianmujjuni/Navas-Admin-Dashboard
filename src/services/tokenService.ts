import axios from "axios";
import { toast } from "react-toastify";

const API_BASE_URL = "https://narvas.3dservices.co.ug";
type DeviceStatus = "play" | "pause";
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


// Timeout utility
const timeoutPromise = (promise: Promise<any>, time: number): Promise<any> =>
  Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Request timed out")), time)
    ),
  ]);
// Retry utility
const withRetry = async (
  fn: () => Promise<any>,
  retries: number = 3
): Promise<any> => {
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === retries - 1) throw error;
      // Exponential backoff: 1s, 2s, 4s, etc.
      await new Promise((resolve) =>
        setTimeout(resolve, 1000 * Math.pow(2, i))
      );
    }
  }
  throw new Error("Retry logic failed"); // Should never reach here
};

export const deviceTokenPausePlay = async (
  deviceImei: string,
  status: DeviceStatus
): Promise<any> => {
  console.log("Device IMEI and Status:", deviceImei, status);

  try {
    const payloadData = {
      data: {
        device_imei: deviceImei,
      },
    };

    const endpoint =
      status === "play"
        ? `${API_BASE_URL}/tokens/subscriptions/restore`
        : `${API_BASE_URL}/tokens/subscriptions/pause`;

    // Wrap axios call with retry and timeout
    const apiCall = () =>
      timeoutPromise(
        axios.post(endpoint, payloadData),
        10000 // 10-second timeout
      );

    const res = await withRetry(apiCall, 3); // Retry up to 3 times

    Alert.alert(
      "Info",
      status === "play"
        ? "Device Subscription Restored"
        : "Device Subscription Paused"
    );

    console.log(`${status} Response:`, res.data);
    return res.data;
  } catch (error: any) {
    console.error(`Error ${status}ing device subscription:`, error);
    
    Alert.alert(
      "Error",
      error.message || `Failed to ${status} device subscription`
    );
    throw error;
  }
};
