import customAxios from "../custom-axios";
import { getCookie } from "./UserService";

export async function createGroup(groupName: string) {
  const clientId = getCookie("_stl_ggl_ctc") || "";

  const groupData = {
    data: {
      group_name: groupName,
      group_parent_owner: clientId,
    },
  };
  try {
    const response = await customAxios.post(`groups/create`, groupData);
    if (response) {
      return response;
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}

export async function getGroups() {
  const clientId = getCookie("_stl_ggl_ctc") || "";
  try {
    const response = await customAxios.get(`groups/client/${clientId}/list`);
    if (response) {
      return response;
    } else {
      throw Error("Failed to get groups");
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}

export async function updateGroupName(groupId: string, groupName: string) {
  const groupUpdateData = {
    data: {
      new_group_name: groupName,
    },
  };
  try {
    const response = await customAxios.put(
      `groups/${groupId}/update`,
      groupUpdateData
    );
    if (response) {
      return response;
    } else {
      throw Error("Failed to update group name");
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}

export async function deleteGroup(groupId: string) {
  try {
    const response = await customAxios.delete(`groups/${groupId}/delete`);
    if (response) {
      return response;
    } else {
      throw Error("Failed to delete group");
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}

export async function attachDeviceToGroup(
  groupId: string,
  deviceIds: Array<string> = []
) {
  const attachData = {
    data: {
      devices: deviceIds,
    },
  };
  try {
    const response = await customAxios.post(
      `groups/${groupId}/attach-devices`,
      attachData
    );
    if (response) {
      return response;
    } else {
      throw Error("Failed to attach device to group");
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}
export async function detachDeviceFromGroup(
  groupId: string,
  // deviceIds: Array<string> = []
  deviceImei: string
) {
  const detachData = {
    data: {
      devices: deviceImei ? [deviceImei] : [],
    },
  };
  try {
    const response = await customAxios.put(
      `groups/${groupId}/detach-devices`,
      detachData
    );
    if (response) {
      return response;
    } else {
      throw Error("Failed to detach device from group");
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}

export async function attachUserToDeviceGroup(groupId: string, userId: string) {
  try {
    const response = await customAxios.put(
      `groups/${groupId}/attach-user/${userId}/selected`,
      {}
    );
    if (response) {
      return response;
    } else {
      throw Error("Failed to attach user to group");
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}

export async function detachUserFromGroup(
  groupId: string,
  // deviceIds: Array<string> = []
  userId: string
) {
  try {
    const response = await customAxios.put(
      `groups/${groupId}/users/${userId}/detach`,
      {}
    );
    if (response) {
      return response;
    } else {
      throw Error("Failed to detach user from group");
    }
  } catch (error) {
    if (typeof error === "object" && error !== null && "response" in error) {
      throw Error(`${(error as any).response.data.message}`);
    }
  }
}
