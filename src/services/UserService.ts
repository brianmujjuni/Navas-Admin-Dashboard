import axios from "axios";

export async function createUser(
  account_name: string,
  username: string,
  account_type: string,
  assigned_role: string,
  email: string,
  password: string,
  root_account: string,
  author: string,
  billing_type: string
) {
  const userData = {
    data: {
      account_name,
      username,
      account_type,
      assigned_role,
      email,
      password,
      root_account,
      author,
      billing_type,
    },
  };
  try {
    // const response = await customAxios.post("users/create", userData);

    const response = await axios.post(
      "https://narvas.3dservices.co.ug/users/create",
      userData
    );
    if (response) {
      console.log("......", response);
      return response;
    } else {
      throw Error("Failed to create user");
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}

export async function getUsers() {
  try {
    const client ={
      data:{
       "primary_account": getCookie("_stl_ggl_ctp")
      }
    }
    const response = await axios.post(
      // "https://narvas.3dservices.co.ug/users/allx"
      "https://narvas.3dservices.co.ug/users/all",client
    );
    if (response) {
      return response.data.data;
    } else {
      throw Error("Failed to get users");
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}

export async function blockAccount(userId: any, action: string) {
  const accountData = {
    data: {
      action: action,
      account_uid: userId,
    },
  };
  try {
    const response = await axios.post(
      "https://narvas.3dservices.co.ug//users/action",
      accountData
    );
    if (response?.data.ok || response?.data) {
      await getUsers();
      return response;
    } else {
      throw Error("Failed to block user");
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}

export const getInitials = (name: string) => {
  if (!name) return "";
  const words = name.split(" ");
  let initials = "";
  for (let i = 0; i < Math.min(words.length, 2); i++) {
    initials += words[i][0];
  }

  return initials.toUpperCase();
};

export async function updateUserPassword(
  account_uid: string,
  newPassword: string
) {
  // /users/NTI5NjAwODAxMTI2MjIyODA=/change-password
  const data = {
    data: {
      new_password: newPassword,
    },
  };
  try {
    const response = await axios.put(
      "https://narvas.3dservices.co.ug//users/" +
        account_uid +
        "/change-password",
      data
    );
    if (response?.data.ok || response?.data) {
      await getUsers();
      return response;
    } else {
      throw Error("Failed to update user password");
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}

export async function fetchSingleUser(userId: string) {
  try {
    const response = await axios.get(
      `https://narvas.3dservices.co.ug/users/${userId}/details`
    );
    if (response) {
      return response.data.data;
    } else {
      throw Error("Failed to get user");
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}
export const getCookie = (name: string) => {
  const cookies = document.cookie.split("; ");
  const cookie = cookies.find((row) => row.startsWith(`${name}=`));
  return cookie ? cookie.substring(name.length + 1) : null;
};
