import { useEffect, useState, useCallback } from "react";
import { getGeozones } from "../../services/GeofenceServices";
import Swal from "sweetalert2";
import { getCookie } from "../../services/UserService";
import AttachGeofenceDevices from "./attachGeofenceDevices";

interface Geofence {
  geozone_uid: string;
  geozone_owner_name: string;
  geozone_description: string;
  geozone_name: string;
  // Add other properties as needed
}

function GeofenceTable() {
  const [geofenceList, setGeofenceList] = useState<Geofence[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedGeofence, setSelectedGeofence] = useState<string | null>(null);
  const [checkedGeofences, setCheckedGeofences] = useState<Set<string>>(
    new Set()
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchGeofences = useCallback(async () => {
    console.log("Fetching geofence list...");
    setIsLoading(true);
    try {
      const geofenceOwner = getCookie("_stl_ggl_ctc") || "";
      const response = await getGeozones(geofenceOwner);
      console.log("Geofence List:", response);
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

  useEffect(() => {
    fetchGeofences();
  }, [fetchGeofences]);

  const handleRadioChange = (geofenceId: string) => {
    setSelectedGeofence(geofenceId);
  };

  const handleCheckboxChange = (geofenceId: string) => {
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
    setSelectedGeofence(geofenceId)
    setIsModalOpen(true);
    console.log("Downloading geofence:", geofenceId);
  };

  const handleEdit = (geofenceId: string) => {
    // Implement edit logic
    console.log("Editing geofence:", geofenceId);
  };

  const handleDelete = (geofenceId: string) => {
    // Implement delete logic
    console.log("Deleting geofence:", geofenceId);
  };

  if (isLoading) {
    return <div className="text-center py-4">Loading geofences...</div>;
  }

  if (geofenceList.length === 0) {
    return <div className="text-center py-4">No geofences found</div>;
  }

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
              <td>
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={checkedGeofences.has(geofence.geozone_uid)}
                    onChange={() => handleCheckboxChange(geofence.geozone_uid)}
                    id={`checkbox-${geofence.geozone_uid}`}
                  />
                </div>
              </td>
              <td>
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="geofenceRadio"
                    checked={selectedGeofence === geofence.geozone_uid}
                    onChange={() => handleRadioChange(geofence.geozone_uid)}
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
      <AttachGeofenceDevices
        geofenceId={selectedGeofence}
        isModalOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}

export default GeofenceTable;
