import { useCallback, useEffect, useState } from "react";
import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import { updateDeviceProperties } from "../../services/UnitsService";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { getClients } from "../../services/ClientsService";
import { fetchSimCards } from "../../services/AssetsService";
interface UpdateDevicesProps {
  isModalOpen: boolean;
  onClose: () => void;
  selectedDevice: any; // Assuming selectedDevice is an object with device details
}
export default function updateUnits({
  isModalOpen,
  onClose,
  selectedDevice,
}: UpdateDevicesProps) {
  const [deviceName, setDeviceName] = useState(
    selectedDevice.device_name || ""
  );
  const [deviceImei, setDeviceImei] = useState(
    selectedDevice.device_imei || ""
  );
  const [simCard, setSimCard] = useState(selectedDevice.simcard || "");
  const [selectedSimCard, setSelectedSimCard] = useState(
    selectedDevice.simcard || ""
  );
  const [carMake, setCarMake] = useState(selectedDevice?.car_make || "");
  const [carModel, setCarModel] = useState(selectedDevice?.car_model || "");
  const [clientName, setClientName] = useState(selectedDevice?.client || "");
  const [vinNumber, setVinNumber] = useState(selectedDevice?.vin_number || "");
  const [carType, setCarType] = useState(selectedDevice?.car_type || "");
  const [clients, setClients] = useState<any[]>([]);
  const [simCards, setSimCards] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  // console.log("Selected Device:", selectedDevice);
  useEffect(() => {
    setDeviceName(selectedDevice?.device_name);
    setDeviceImei(selectedDevice?.device_imei);
    setSimCard(selectedDevice?.simcard);
    setCarMake(selectedDevice?.car_make);
    setCarModel(selectedDevice?.car_model);
    setClientName(selectedDevice?.client);
    setVinNumber(selectedDevice?.vin_number);
    setCarType(selectedDevice?.car_type);
  }, [selectedDevice]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const response = await getClients();
        if (response) {
          console.log("woooooo", response.data);
          setClients(response.data);
        }
      } catch (error) {
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

   useEffect(() => {
      const LoadSimCards = async () => {
        try {
          setIsLoading(true);
          // Simulate fetching sim card data
          // Replace with your actual API call
          const response = await fetchSimCards(); // Example API endpoint
          console.log("Sim cards fetched:", response.data);
          setSimCards(response.data);
        } catch (error) {
          console.error("Error fetching sim cards:", error);
        } finally {
          setIsLoading(false);
        }
      };
      LoadSimCards();
    }, []);

  const handleUpdate = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await updateDeviceProperties(
        deviceImei,
        deviceName,
        simCard,
        selectedSimCard,
        carMake,
        carModel,
        clientName,
        vinNumber,
        carType
      );
      if (response) {
        toast("Device update successfully", {
          type: "success",
          position: "top-right",
          autoClose: 2000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
        });
        onClose();
      }
    } catch (error) {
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
  return (
    <>
      <Modal show={isModalOpen} onHide={onClose} centered size="lg">
        <Modal.Header
          closeButton
          style={{ backgroundColor: "#4b98a0", color: "white" }}
        >
          <Modal.Title>Update Device Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="mb-3">
            <Row md={12}>
              <Col md={4}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>Device Name </Form.Label>
                  <Form.Control
                    value={deviceName}
                    onChange={(e) => setDeviceName(e.target.value)}
                    type="text"
                    placeholder="Enter device name"
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>Select Simcard</Form.Label>
                  <Form.Control
                    value={simCard}
                    onChange={(e) => setSimCard(e.target.value)}
                    type="text"
                    placeholder="Enter simcard"
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>Car Make</Form.Label>
                  <Form.Control
                    value={carMake}
                    onChange={(e) => setCarMake(e.target.value)}
                    type="text"
                    placeholder="Enter car make"
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row md={12} className="mt-3">
              <Col md={6}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>Car Model</Form.Label>
                  <Form.Control
                    value={carModel}
                    onChange={(e) => setCarModel(e.target.value)}
                    type="text"
                    placeholder="Enter car model"
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Select Client</Form.Label>
                  <Form.Select aria-label="Select Telecom" required onChange={(e) => setClientName(e.target.value)}>
                    <option value="">Select New Client ... </option>
                    {clients.map((client) => (
                      <option value={client.client_uid}>{client.client_name}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
               
              </Col>
            </Row>
            <Row md={12} className="mt-3">
              <Col md={6}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>Vin Number</Form.Label>
                  <Form.Control
                    value={vinNumber}
                    onChange={(e) => setVinNumber(e.target.value)}
                    type="text"
                    placeholder="Enter vin number"
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>Vehicle Type</Form.Label>
                  <Form.Control
                    value={carType}
                    onChange={(e) => setCarType(e.target.value)}
                    type="text"
                    placeholder="Enter vehicle type"
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
          <Button variant="primary" onClick={() => handleUpdate()}>
            {isLoading ? "Updating Device" : "Update Device"}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
