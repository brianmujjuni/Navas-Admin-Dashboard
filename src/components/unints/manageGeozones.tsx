import { useCallback, useEffect, useState } from "react";
import { Button, Modal } from "react-bootstrap";
import { getUnitsGeofence } from "../../services/UnitsService";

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

  const fetchDevicesGeofences = useCallback(async (deviceId: String) => {
    try {
      const response = await getUnitsGeofence(deviceId);
      if (response) {
        console.log("Devices in geofence:", response);
      }
    } catch (error) {
      console.error("Error fetching devices:", error);
    }
  }, []);

  console.log(selectedDevice)

  useEffect(() => {
    fetchDevicesGeofences(selectedDevice);
  }, [selectedDevice, fetchDevicesGeofences]);
  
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
          <p>Hello Manage</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
          <Button variant="primary">Save Changes</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
