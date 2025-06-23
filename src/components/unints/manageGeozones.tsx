import { useCallback, useEffect, useState } from "react";
import { Button, Card, Col, Modal, Row, Table } from "react-bootstrap";
import {
  detachDevicesFromGeozone,
  getUnitsGeofence,
} from "../../services/UnitsService";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { FaBoxOpen } from "react-icons/fa";
interface ManageGeozonesProps {
  isModalOpen: boolean;
  onClose: () => void;
  selectedDevice: any;
}

export default function manageGeozones({
  isModalOpen,
  onClose,
  selectedDevice,
}: ManageGeozonesProps) {
  const [deviceGeofences, setDeviceGeofences] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchDevicesGeofences = useCallback(async (deviceId: String) => {
    
    try {
      const response = await getUnitsGeofence(deviceId);
      if (response) {
        setDeviceGeofences(response.data);
      }
    } catch (error) {
      // Swal.fire({
      //   title: "Error",
      //   text:
      //     error instanceof Error ? error.message : "An unknown error occurred",
      //   icon: "error",
      // });
    } finally {
      
    }
  }, []);

  useEffect(() => {
    
    fetchDevicesGeofences(selectedDevice);
    
  }, [selectedDevice, fetchDevicesGeofences]);

  const detachDeviceFromGeofence = useCallback(
    async (geozoneId: String, deviceImei: String) => {
      try {
        const result = await Swal.fire({
          title: "Are you sure?",
          text: "You won't be able to revert this!",
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: "#fcba03",
          cancelButtonColor: "#d33",
          confirmButtonText: "Yes, detach it!",
        });

        if (result.isConfirmed) {
          // Call the delete API here
          const response = await detachDevicesFromGeozone(
            geozoneId,
            deviceImei
          );
          if (response) {
            toast("Device detached successfully", {
              type: "success",
              position: "top-right",
              autoClose: 2000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
            });
          }
          // Simulate API call
          // deviceGeofences((prev) =>
          //   prev.filter((geofence) => geofence.geozone_uid !== geofenceId)
          // );
        }
      } catch (error) {
       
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
    []
  );


  return (
    <>
      <Modal show={isModalOpen} onHide={onClose} centered size="lg">
        <Modal.Header
          closeButton
          style={{ backgroundColor: "#4b98a0", color: "white" }}
        >
          <Modal.Title>Manage Device Geofences</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Col
            md={12}
            className="d-flex flex-column"
            style={{
              height: "calc(100vh - [HEADER_HEIGHT])",
              minHeight: "100px", // Set your minimum height here
            }}
          >
            <Row className="flex-grow-1 g-0">
              <Col className="d-flex flex-column h-100">
                <Card className="shadow-sm flex-grow-1 h-100 d-flex flex-column">
                  <div className="p-3 border-bottom b-white">
                    <div className="d-flex justify-content-between align-items-center">
                      <h5 className="mb-0">Device Geofence List</h5>
                    </div>
                  </div>
                  <div
                    className="flex-grow-1 overflow-auto position-relative"
                    style={{ minHeight: "300px" }}
                  >
                    <Table hover className="mb-0">
                      <thead className="bg-light sticky-top">
                        <tr>
                          <th className="ps-4 py-3 text-nowrap">
                            Geozone Name
                          </th>
                          <th className="ps-4 py-3 text-nowrap">
                            Geozone Description
                          </th>
                          <th className="pe-4 py-3 text-end">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {deviceGeofences.map((geofence) => (
                          <tr key={geofence.geozone_uid}>
                            <td className="ps-4">{geofence.zone_name}</td>
                            <td className="ps-4">
                              {geofence.zone_description}
                            </td>
                            <td className="pe-4 text-end">
                              <Button
                                variant="danger"
                                className="btn btn-soft-danger btn-icon btn-sm rounded-circle"
                                size="sm"
                                onClick={() =>
                                  detachDeviceFromGeofence(
                                    geofence.zone_uid,
                                    selectedDevice
                                  )
                                }
                              >
                                <i className="ti ti-trash"></i>
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </div>
                  {deviceGeofences.length === 0 && (
                    <div className="flex-grow-1 d-flex flex-column justify-content-center align-items-center">
                      <FaBoxOpen size={48} className="text-muted mb-3" />
                      <h5>No Devices Found</h5>
                      <p className="text-muted mb-4">
                        Attach a device to a geofence to manage it.
                      </p>
                    </div>
                  )}
                </Card>
              </Col>
            </Row>
          </Col>
        </Modal.Body>
        {/* <Modal.Footer>
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
        </Modal.Footer> */}
      </Modal>
    </>
  );
}
