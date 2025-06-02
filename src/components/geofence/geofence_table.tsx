<<<<<<< HEAD
import React from "react";

function GeofenceTable() {
  return (
    <>
      <div className="table-responsive">
        <table className="table table-hover text-nowrap mb-">
          <thead className="bg-light-subtle">
            <tr>
              <th>&nbsp;&nbsp;</th>
              <th>&nbsp;&nbsp;</th>
              <th>Report Logs</th>
              <th>&nbsp;&nbsp;</th>
              <th className="text-center">&nbsp;&nbsp;</th>
              <th className="text-center">&nbsp;&nbsp;</th>
              <th className="text-center">&nbsp;&nbsp;</th>
              <th className="text-center">&nbsp;&nbsp;</th>
            </tr>
          </thead>
          <tbody>
            <tr>
=======
import { useEffect, useState, useCallback } from "react";
import {
  deleteGeozone,
  getGeofenceDevices,
  getGeozones,
} from "../../services/GeofenceServices";
import Swal from "sweetalert2";
import { getCookie } from "../../services/UserService";
import AttachGeofenceDevices from "./attachGeofenceDevices";
import { toast } from "react-toastify";
import { FaBoxOpen } from "react-icons/fa";
interface Geofence {
  date_created: string;
  geozone_description: string;
  geozone_name: string;
  geozone_owner: string;
  geozone_owner_name: string;
  geozone_points: string; // Raw string from server
  geozone_uid: string;
  // Add other properties as needed
}

interface GeofenceTableProps {
  handleServerGeofences: (geofences: Geofence[]) => void;
}

// import type { GeoZone } from "./geofence"; // Ensure this import is present or adjust the import path as needed

// interface GeofenceTableProps {
//   handleServerGeofences: (geofences: GeoZone[]) => void;
// }

function GeofenceTable({ handleServerGeofences }: GeofenceTableProps) {
  const [geofenceList, setGeofenceList] = useState<Geofence[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedGeofence, setSelectedGeofence] = useState<string | null>(null);
  const [checkedGeofences, setCheckedGeofences] = useState<Set<string>>(
    new Set()
  );
  const [userLoggedIn, setUserLoggedIn] = useState<string | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [clickedGeofence, setClickedGeofence] = useState<string | null>(null);

  useCallback(() => {
    setUserLoggedIn(getCookie("_stl_ggl_ctc") || "");
  }, []);

  const fetchGeofences = useCallback(async () => {
    console.log("Fetching geofence list...");
    setIsLoading(true);
    try {
      const geofenceOwner = getCookie("_stl_ggl_ctc") || "";
      const response = await getGeozones(geofenceOwner);
      console.log("Geofences fetched:", response.data);
      if (!response) {
        Swal.fire({
          title: "Error",
          text: "No Geozones Found",
          icon: "error",
        });
      }
      handleServerGeofences(response.data);
      setGeofenceList(response.data);
    } catch (error) {
      console.error("Error fetching geofences:", error);
      Swal.fire({
        title: "Error",
        text:
          error instanceof Error ? error.message : "An unknown error occurred",
        icon: "error",
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchDevicesGeofences = useCallback(async (geofenceId: String) => {
    const response = await getGeofenceDevices(geofenceId);
    if (response) {
      console.log("Devices in geofence:", response);
    }
  }, []);

  useEffect(() => {
    fetchGeofences();
  }, [fetchGeofences]);

  const handleRadioChange = (geofenceId: string,geozoneCordinates: string) => {
    // Fetch devices associated with the selected geofence
    // console.log("Selected geofence coordinates:", geozoneCordinates);
    const geozonePointsArray = JSON.parse(geozoneCordinates) as [number, number][];
    console.log("Parsed geofence coordinates:", geozonePointsArray);
    setSelectedGeofence(geofenceId);
  };

  const handleCheckboxChange = (geofenceId: string,) => {
    setCheckedGeofences((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(geofenceId)) {
        newSet.delete(geofenceId);
      } else {
        newSet.add(geofenceId);
      }
      return newSet;
    });
  };

  const handleDownload = (geofenceId: string) => {
    // Implement download logic
    setSelectedGeofence(geofenceId);
    setIsModalOpen(true);
    console.log("Downloading geofence:", geofenceId);
  };

  const handleEdit = (geofenceId: string) => {
    fetchDevicesGeofences(geofenceId);
    // Implement edit logic
    console.log("Editing geofence:", geofenceId);
  };

  const handleDelete = useCallback(
    async (geofenceId: string) => {
      try {
        const result = await Swal.fire({
          title: "Are you sure?",
          text: "You won't be able to revert this!",
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: "#fcba03",
          cancelButtonColor: "#d33",
          confirmButtonText: "Yes, delete it!",
        });

        if (result.isConfirmed) {
          // Call the delete API here
          const response = await deleteGeozone(geofenceId);
          if (response) {
            toast("Geofence deleted successfully", {
              type: "success",
              position: "top-right",
              autoClose: 2000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
            });
          }
          // Simulate API call
          setGeofenceList((prev) =>
            prev.filter((geofence) => geofence.geozone_uid !== geofenceId)
          );
        }
      } catch (error) {
        console.error("Error deleting geofence:", error);
        Swal.fire({
          title: "Error",
          text:
            error instanceof Error
              ? error.message
              : "An unknown error occurred",
          icon: "error",
        });
      }
    },
    [geofenceList]
  );

  if (isLoading) {
    return <div className="text-center py-4">Loading geofences...</div>;
  }

  // if (geofenceList.length === 0) {
  //   return <div className="text-center py-4">No geofences found</div>;
  // }

  return (
    <div className="table-responsive">
      <table className="table table-hover mb-0">
        <thead className="bg-light-subtle">
          <tr>
            <th style={{ width: "30px" }}></th>
            <th style={{ width: "30px" }}></th>
            <th>Geofence Name</th>
            <th>Geofence Description</th>
            <th>Geofence Owner</th>
            <th className="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          {geofenceList.map((geofence) => (
            <tr key={geofence.geozone_uid}>
>>>>>>> repo-b/mvpGeofence
              <td>
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
<<<<<<< HEAD
                    value=""
                    id="flexCheckDefault"
                  ></input>
=======
                    checked={checkedGeofences.has(geofence.geozone_uid)}
                    onChange={() => handleCheckboxChange(geofence.geozone_uid)}
                    id={`checkbox-${geofence.geozone_uid}`}
                  />
>>>>>>> repo-b/mvpGeofence
                </div>
              </td>
              <td>
                <div className="form-check">
                  <input
<<<<<<< HEAD
                    className="form-radio-input"
                    type="radio"
                    value=""
                    id="flexCheckDefault"
                  ></input>
                </div>
              </td>
              <td>AFRICA OIL PETROL Station Bwaise</td>

              <td className="pe-3">
                <div className="hstack gap-1 justify-content-between">
                  <a
                    href="javascript:void(0);"
                    className="btn btn-soft-danger btn-icon btn-sm rounded-circle"
                  >
                    {" "}
                    <i className="ti ti-download"></i>
                  </a>
                  <a
                    href="javascript:void(0);"
                    className="btn btn-soft-danger btn-icon btn-sm rounded-circle"
                  >
                    {" "}
                    <i className="ti ti-download"></i>
                  </a>
                  <a
                    href="javascript:void(0);"
                    className="btn btn-soft-danger btn-icon btn-sm rounded-circle"
                  >
                    {" "}
                    <i className="ti ti-download"></i>
                  </a>
                  <a
                    href="javascript:void(0);"
                    className="btn btn-soft-danger btn-icon btn-sm rounded-circle"
                  >
                    {" "}
                    <i className="ti ti-layers-alt"></i>
                  </a>
                  <a
                    href="javascript:void(0);"
                    className="btn btn-soft-danger btn-icon btn-sm rounded-circle"
                  >
                    {" "}
                    <i className="ti ti-download"></i>
                  </a>
                </div>
              </td>
              
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}



=======
                    className="form-check-input"
                    type="radio"
                    name="geofenceRadio"
                    checked={selectedGeofence === geofence.geozone_uid}
                    onChange={() => handleRadioChange(geofence.geozone_uid, geofence.geozone_points)}
                    id={`radio-${geofence.geozone_uid}`}
                  />
                </div>
              </td>
              <td>{geofence.geozone_name}</td>
              <td>{geofence.geozone_description}</td>
              <td>{geofence.geozone_owner_name}</td>
              <td className="text-end pe-3">
                <div className="hstack gap-2 justify-content-end">
                  <button
                    onClick={() => handleDownload(geofence.geozone_uid)}
                    className="btn btn-soft-primary btn-icon btn-sm rounded-circle"
                    title="Download"
                  >
                    <i className="ti ti-download"></i>
                  </button>

                  <button
                    onClick={() => handleEdit(geofence.geozone_uid)}
                    className="btn btn-soft-success btn-icon btn-sm rounded-circle"
                    title="Edit"
                  >
                    <i className="ti ti-edit"></i>
                  </button>
                  <button
                    onClick={() => handleDelete(geofence.geozone_uid)}
                    className="btn btn-soft-danger btn-icon btn-sm rounded-circle"
                    title="Delete"
                  >
                    <i className="ti ti-trash"></i>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {geofenceList.length === 0 && (
        <div className="flex-grow-1 d-flex flex-column justify-content-center align-items-center mt-3">
          <FaBoxOpen size={48} className="text-muted mb-3" />
          <h5>No Geofences Found</h5>
          <p className="text-muted mb-4">Add a new geofence to get started</p>
        </div>
      )}
      <AttachGeofenceDevices
        geofenceId={selectedGeofence}
        isModalOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        geofenceOwner={userLoggedIn}
      />
    </div>
  );
}

>>>>>>> repo-b/mvpGeofence
export default GeofenceTable;
