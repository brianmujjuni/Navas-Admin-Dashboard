import axios from "axios";
import customAxios from "../custom-axios";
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
    const response = await axios.post("https://narvas.3dservices.co.ug/users/create",userData)
    if (response) {
      console.log('......',response)
      return response;
    } else {
      throw Error("Failed to create user");
    }
  } catch (error) {
    throw Error(`err: ${(error as any).message}`);
  }
}

export async function getUsers() {
  try {
    const response = await axios.get("https://narvas.3dservices.co.ug/users/allx");
    if (response) {
      return response.data.data;
    } else {
      throw Error("Failed to get users");
    }
  } catch (error) {
    throw Error(`err: ${(error as any).message}`);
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
// export async function getMeals() {
//     try {
//       const response = await axios.get(
//         " https://www.themealdb.com/api/json/v1/1/search.php?f=b"
//       );

//       const data = response.data.meals;

//       if (response?.data) {
//         const meals = data;
//         return meals;
//       } else {
//         throw Error("No meal found.");
//       }
//     } catch (error) {
//       throw Error("err:", error);
//     }
//   }
