import { Modal, Button, Col, Row } from "react-bootstrap";
import { useCallback, useEffect, useState } from "react";
import { getClients, getDevicesByClient } from "../../services/ReportsService";
import { attachDevisesToGeozone } from "../../services/GeofenceServices";
import SearchableMultiSelect from "../global/SearchableFilter";
import { toast } from "react-toastify";
import { set } from "zod";

interface AttachGeofenceDevicesProps {
  geofenceId: string | null;
  isModalOpen: boolean;
  geofenceOwner: string | null;
  onClose: () => void;
  onSave?: (selectedDevices: string[]) => void; // Optional save handler
}

export default function AttachGeofenceDevices({
  geofenceId,
  isModalOpen,
  onClose,
  onSave,
  geofenceOwner,
}: AttachGeofenceDevicesProps) {
  const [units, setUnits] = useState([]);
  const [selectedUnits, setselectedUnits] = useState<string[]>([]);
  const [selectedClients, setselectedClients] = useState<string[]>([]);
  const [client, setClient] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchDevices = async () => {
      // Early return if selectedClients is empty
      if (selectedClients.length === 0) {
        setUnits([]); // Clear devices when no client is selected
        return;
      }

      try {
        // Use the first selected client (assuming selectedClients[0] is the accountId)
        const accountId = selectedClients[0];
        const response = await getDevicesByClient(accountId);

        if (response?.data) {
          const data = response.data.map((device: any) => ({
            value: device.device_imei,
            label: device.device_name,
          }));
          setUnits(data);
        }
      } catch (error) {
        toast.error(`Error fetching devices: ${error}`, {
          position: "top-right",
          autoClose: 5000,
        });
        setUnits([]); // Clear devices on error
      }
    };

    fetchDevices();
  }, [selectedClients]);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const response = await getClients();
        if (response) {
          const data = response.map((client: any) => ({
            value: client.client_uid,
            label: client.client_name,
          }));
          setClient(data);
        }
      } catch (error) {
        toast(`Error fetching clients: ${error}`, {
          type: "error",
          position: "top-right",
          autoClose: 5000,
        });
      }
    };
    fetchClients();
  }, []);

  const attachDevices = useCallback(async () => {
    try {
      setIsLoading(true);
      if (geofenceId) {
        const response = await attachDevisesToGeozone(
          selectedUnits,
          geofenceId
        );
        if (response) {
          toast("Devices attached successfully", {
            type: "success",
            position: "top-right",
            autoClose: 5000,
          });
        }
      } else {
        toast("No geofence selected", {
          type: "error",
          position: "top-right",
          autoClose: 5000,
        });
      }
    } catch (error) {
      toast(`Error attaching devices: ${error}`, {
        type: "error",
        position: "top-right",
        autoClose: 5000,
      });
    } finally {
      onClose(); // Close the modal after attaching devices
      setIsLoading(false);
      setselectedUnits([]); // Clear selected units
      setselectedClients([]); // Clear selected clients
    }
  }, [selectedUnits, geofenceId]);

  return (
    <div>
      {/* Trigger button - control should be in parent component */}
      {/* <Button
        variant="soft-primary"
        className="btn-icon btn-sm rounded-circle"
        onClick={() => {}}
      >
        <i className="ti ti-download"></i>
      </Button> */}

      {/* React Bootstrap Modal */}
      <Modal show={isModalOpen} onHide={onClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Attach Devices to Geofence</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {/* {geofenceId ? (
            <p>
              Select devices to attach to geofence:{" "}
              <strong>{geofenceId}</strong>
            </p>
          ) : (
            <p>No geofence selected</p>
          )} */}

          {/* Device selection UI would go here */}
          <div className="mb-3">
            <Col md={12}>
              <Row>
                <Col md={12} className="mb-3">
                  <SearchableMultiSelect
                    options={client}
                    selectedValues={selectedClients}
                    onChange={setselectedClients}
                    placeholder="Select Clients..."
                    searchPlaceholder="Select Clients..."
                  />
                </Col>
              </Row>
              <Row>
                <Col md={12}>
                  <SearchableMultiSelect
                    options={units}
                    selectedValues={selectedUnits}
                    onChange={setselectedUnits}
                    placeholder="Select Units..."
                    searchPlaceholder="Select Units..."
                  />
                </Col>
              </Row>
            </Col>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
          <Button variant="primary" onClick={attachDevices}>
            {isLoading ? "Saving....." : "Save Changes"}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
