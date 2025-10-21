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
    const client = {
      data: {
        primary_account: getCookie("_stl_ggl_ctp"),
      },
    };
    const response = await axios.post(
      // "https://narvas.3dservices.co.ug/users/allx"
      "https://narvas.3dservices.co.ug/users/all",
      client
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

///seed data to server

const rawData = [
  {
    account: "mariam",
    user: "mariam",
    email: "mariam@gmail.com",
    password: "pass123",
    assigned_role: "bo1_admin",
  },
  //   {
  //     account: "timothy",
  //     user: "timothy",
  //     email: "timothy@3dservices.co.ug",
  //     password: "pass123",
  //     assigned_role: "bo1_admin",
  //   },
  //   {
  //     account: "Zulayika",
  //     user: "Zulayika",
  //     email: "Zulayika@3dservices.co.ug",
  //     password: "pass123",
  //     assigned_role: "bo1_admin",
  //   },
  //   {
  //     account: "monica",
  //     user: "monica",
  //     email: "monica@3dservices.co.ug",
  //     password: "pass123",
  //     assigned_role: "bo1_admin",
  //   },
  //   {
  //     account: "anthone",
  //     user: "anthone",
  //     email: "anthone@3dservices.co.ug",
  //     password: "pass123",
  //     assigned_role: "bo1_admin",
  //   },
  //   {
  //     account: "alfred",
  //     user: "alfred",
  //     email: "alfred.mbogo@3dservices.co.ug",
  //     password: "pass123",
  //     assigned_role: "bo1_admin",
  //   },
  //   {
  //     account: "mauline",
  //     user: "mauline",
  //     email: "mauline.asasiira@3dservices.co.ug",
  //     password: "pass123",
  //     assigned_role: "bo1_admin",
  //   },
  //   {
  //     account: "warren",
  //     user: "warren",
  //     email: "warren.beyendeza@3dservices.co.ug",
  //     password: "pass123",
  //     assigned_role: "bo1_admin",
  //   },
  //   {
  //     account: "nagib",
  //     user: "nagib",
  //     email: "nagib.mukiibi@3dservices.co.ug",
  //     password: "pass123",
  //     assigned_role: "bo1_admin",
  //   },
  //   {
  //     account: "lawrence",
  //     user: "lawrence",
  //     email: "lawrence.ojuk@3dservices.co.ug",
  //     password: "pass123",
  //     assigned_role: "bo1_admin",
  //   },
  //   {
  //     account: "sande",
  //     user: "sande",
  //     email: "sande@3dservices.co.ug",
  //     password: "pass123",
  //     assigned_role: "bo1_admin",
  //   },
  //   {
  //     account: "janet",
  //     user: "janet",
  //     email: "janet@3dservices.co.ug",
  //     password: "pass123",
  //     assigned_role: "bo1_admin",
  //   },
  //   {
  //     account: "patrick",
  //     user: "patrick",
  //     email: "patrick.okot@3dservices.co.ug",
  //     password: "pass123",
  //     assigned_role: "bo1_admin",
  //   },
  //   {
  //     account: "ismael",
  //     user: "ismael",
  //     email: "ismael.zikusoka@3dservices.co.ug",
  //     password: "pass123",
  //     assigned_role: "bo1_admin",
  //   },
  //   {
  //     account: "violet",
  //     user: "violet",
  //     email: "violet.nanyonjo@3dservices.co.ug",
  //     password: "pass123",
  //     assigned_role: "bo1_admin",
  //   },
  //   {
  //     account: "samson",
  //     user: "samson",
  //     email: "samson@3dservices.co.ug",
  //     password: "pass123",
  //     assigned_role: "bo1_admin",
  //   },
  //   {
  //     account: "evelyne",
  //     user: "evelyne",
  //     email: "evelyne@3dservices.co.ug",
  //     password: "pass123",
  //     assigned_role: "bo1_admin",
  //   },
  //   {
  //     account: "sandra",
  //     user: "sandra",
  //     email: "sandra@3dservices.co.ug",
  //     password: "pass123",
  //     assigned_role: "bo1_admin",
  //   },
  //   {
  //     account: "hassan",
  //     user: "hassan",
  //     email: "hassan.kyampa@3dservices.co.ug",
  //     password: "pass123",
  //     assigned_role: "bo1_admin",
  //   },
  //   {
  //     account: "hereminah",
  //     user: "hereminah",
  //     email: "hereminah.somo@3dservices.co.ug",
  //     password: "pass123",
  //     assigned_role: "bo1_admin",
  //   },
  //   {
  //     account: "john",
  //     user: "john ",
  //     email: "john.olupot@3dservices.co.ug",
  //     password: "pass123",
  //     assigned_role: "bo1_admin",
  //   },
  //   {
  //     account: "Joseph",
  //     user: "Joseph",
  //     email: "Joseph.Mulwa@3dservices.co.ug",
  //     password: "pass123",
  //     assigned_role: "bo1_admin",
  //   },
];

const userData = rawData.map((item) => ({
  data: {
    account_name: item.account,
    username: item.user,
    account_type: "inhouse",
    assigned_role: item.assigned_role || "", // default if missing
    email: item.email,
    password: item.password,
    root_account: "NzQwNTk0NzI2NzA5NTM5NjQz",
    author: "1a1db65e-52d5-493b-a1a9-7e495005530a",
    billing_type: "per_month",
  },
}));

export async function seedUsers() {
  try {
    for (const user of userData) {
      const response = await axios.post(
        "https://narvas.3dservices.co.ug/users/create",
        user
      );
      console.log("User created:", response.data);
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      console.error(
        "Error creating users:",
        (error as any).response.data.message
      );
    } else {
      console.error("Error creating users:", error);
    }
  }
}
seedUsers().then(() => {
  console.log("All users processed");
}).catch((error) => {
  console.error("Error in seeding users:", error);
});
// async function sendUsersToEndpoint(users, delayMs = 1000) {
//   const results = [];
//   const totalUsers = users.length;

//   console.log(`Starting to process ${totalUsers} users`);

//   for (let i = 0; i < users.length; i++) {
//     const user = users[i];
//     console.log(
//       `Processing user ${i + 1}/${totalUsers}: ${user.data.username}`
//     );

//     try {
//       // Send each user individually
//       const response = await axios.post(
//         "https://narvas.3dservices.co.ug/users/create",
//         user
//       );

//       results.push({
//         user: user.data.username,
//         status: "success",
//         response: response.data,
//       });

//       console.log(`User ${user.data.username} created successfully`);
//     } catch (error) {
//       results.push({
//         user: user.data.username,
//         status: "error",
//         error: error.response ? error.response.data : error.message,
//       });

//       console.error(
//         `Error creating user ${user.data.username}:`,
//         error.response ? error.response.data : error.message
//       );
//     }

//     // Add delay between requests if not the last user
//     if (i < users.length - 1) {
//       await new Promise((resolve) => setTimeout(resolve, delayMs));
//     }
//   }

//   console.log("All users processed");
//   return results;
// }

// Usage example
// sendUsersToEndpoint(userData)
//   .then((results) => {
//     console.log("Final results:", results);
//     const successful = results.filter((r) => r.status === "success").length;
//     const failed = results.filter((r) => r.status === "error").length;
//     console.log(
//       `Summary: ${successful} users created successfully, ${failed} failed`
//     );
//   })
//   .catch((error) => {
//     console.error("Unexpected error in sending users:", error);
//   });

// async function sendUsersToEndpoint(users, batchSize = 5, delayMs = 1000) {
//   const results = [];
//   const totalUsers = users.length;
//   let processed = 0;

//   console.log(
//     `Starting to process ${totalUsers} users in batches of ${batchSize}`
//   );

//   while (processed < totalUsers) {
//     const batch = users.slice(processed, processed + batchSize);
//     console.log(
//       `Processing batch ${processed / batchSize + 1}: Users ${
//         processed + 1
//       }-${Math.min(processed + batchSize, totalUsers)}`
//     );

//     try {
//       // Send the current batch
//       const response = await axios.post(
//         "https://narvas.3dservices.co.ug/users/create",
//         batch
//       );

//       results.push({
//         batch: processed / batchSize + 1,
//         status: "success",
//         response: response.data,
//         usersProcessed: batch.length,
//       });

//       console.log(`Batch ${processed / batchSize + 1} completed successfully`);
//     } catch (error) {
//       results.push({
//         batch: processed / batchSize + 1,
//         status: "error",
//         error: error.response ? error.response.data : error.message,
//         usersProcessed: batch.length,
//       });

//       console.error(
//         `Error in batch ${processed / batchSize + 1}:`,
//         error.response ? error.response.data : error.message
//       );
//     }

//     processed += batchSize;

//     // Add delay between batches if not the last batch
//     if (processed < totalUsers) {
//       await new Promise((resolve) => setTimeout(resolve, delayMs));
//     }
//   }

//   console.log("All batches processed");
//   return results;
// }
// // console.log("User data to be sent:", userData);

// // sendUsersToEndpoint(userData).then(results=>{
// //   console.log('Final results:', results);
// // })

// // Usage example
// sendUsersToEndpoint(userData)
//   .then(results => {
//     console.log('Final results:', results);
//     const successful = results.filter(r => r.status === 'success').reduce((sum, r) => sum + r.usersProcessed, 0);
//     const failed = results.filter(r => r.status === 'error').reduce((sum, r) => sum + r.usersProcessed, 0);
//     console.log(`Summary: ${successful} users created successfully, ${failed} failed`);
//   })
//   .catch(error => {
//     console.error('Unexpected error in sending users:', error);
//   });
// // seedUsers();
