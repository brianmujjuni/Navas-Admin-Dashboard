import customAxios from "../custom-axios";

export async function createGeofence(
  geozoneName: String,
  geozoneDescription: String,
  geozonePoints: Array<any>,
  geozoneOwner: String
) {
  try {
    const geozoneData = {
      data: {
        geozone_name: geozoneName,
        geozone_decription: geozoneDescription,
        geozone_points: geozonePoints,
        geozone_owner: geozoneOwner,
      },
    };
    const response = await customAxios.post("geozones/create", geozoneData);
    if (response) {
      return response;
    }
  } catch (error) {
    throw Error(`err: ${(error as any).message}`);
  }
}
