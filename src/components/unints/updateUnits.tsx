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
  selectedDevice: any;
}

interface Client {
  client_uid: string;
  client_name: string;
}

interface SimCard {
  simcard_uid: string;
  simcard_number: string;
}

export default function UpdateUnits({
  isModalOpen,
  onClose,
  selectedDevice,
}: UpdateDevicesProps) {
  const [deviceName, setDeviceName] = useState(
    selectedDevice?.device_name || ""
  );
  const [deviceImei, setDeviceImei] = useState(
    selectedDevice?.device_imei || ""
  );

  const [simCard, setSimCard] = useState(selectedDevice?.simcard || "");
  const [currentSimcard, setcurrentSimcard] = useState(
    selectedDevice?.current_simcard || ""
  );
  const [carMake, setCarMake] = useState(selectedDevice?.car_make || "");
  const [carModel, setCarModel] = useState(selectedDevice?.car_model || "");
  const [clientName, setClientName] = useState(
    selectedDevice?.client_uid || selectedDevice?.client || ""
  );

  const [vinNumber, setVinNumber] = useState(selectedDevice?.vin_number || "");
  const [carType, setCarType] = useState(selectedDevice?.car_type || "");

  const [clientUid, setClientUid] = useState(selectedDevice?.client_uid || "");

  const [clients, setClients] = useState<Client[]>([]);
  const [simCards, setSimCards] = useState<SimCard[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Reset form when selectedDevice changes
  useEffect(() => {
    if (selectedDevice) {
      setDeviceName(selectedDevice.device_name || "");
      setDeviceImei(selectedDevice.device_imei || "");
      setSimCard(selectedDevice.simcard || "");
      setCarMake(selectedDevice.car_make || "");
      setCarModel(selectedDevice.car_model || "");
      setClientName(selectedDevice.client_uid || selectedDevice.client || "");
      setVinNumber(selectedDevice.vin_number || "");
      setCarType(selectedDevice.car_type || "");
      setcurrentSimcard(selectedDevice.current_simcard || "");
      setClientUid(selectedDevice?.client_uid || "");
    }
  }, [selectedDevice]);

  // Fetch clients and sim cards on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const [clientsResponse, simCardsResponse] = await Promise.all([
          getClients(),
          fetchSimCards(),
        ]);

        if (clientsResponse) {
          setClients(clientsResponse.data || []);
        }
        if (simCardsResponse) {
          setSimCards(simCardsResponse.data || []);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        toast.error("Failed to load data");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // "data":{
  //       "device_imei": "350317174898480",
  //       "device_name": "UBM 521B",
  //       "simcard": "MTQ4MjA0MzQyNDg2ODk4ODE=",
  //       "current_simcard": "MTcwNjE2MTE4OTg4NDQ1MzM=",
  //       "car_make": "Toyota",
  //       "car_model": "Harrier",
  //       "client": "4059196375948222288046452781a5fd1a",
  //       "vin_number": "001111101",
  //       "car_type": "seadan"
  //   }

  const handleUpdate = useCallback(async () => {
    console.log("...", {
      deviceImei,
      deviceName,
      simCard,
      currentSimcard,
      carMake,
      carModel,
      clientName,
      vinNumber,
      carType,
      clientUid,
    });
    if (
      !deviceName ||
      !deviceImei ||
      !simCard ||
      !carMake ||
      !carModel ||
      !clientName ||
      !vinNumber ||
      !carType
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      setIsLoading(true);
      const response = await updateDeviceProperties(
        deviceImei,
        deviceName,
        simCard,
        currentSimcard,
        carMake,
        carModel,
        clientName,
        vinNumber,
        carType
      );

      if (response) {
        toast.success("Device updated successfully", {
          position: "top-right",
          autoClose: 2000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
        });
        onClose();
      }
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred";
      Swal.fire({
        title: "Error",
        text: errorMessage,
        icon: "error",
      });
    } finally {
      setIsLoading(false);
    }
  }, [
    deviceImei,
    deviceName,
    simCard,
    carMake,
    carModel,
    clientName,
    vinNumber,
    carType,
    onClose,
  ]);

  return (
    <Modal show={isModalOpen} onHide={onClose} centered size="lg">
      <Modal.Header
        closeButton
        style={{ backgroundColor: "#4b98a0", color: "white" }}
      >
        <Modal.Title>Update Device Details</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Row className="mb-3">
            <Col md={4}>
              <Form.Group controlId="formDeviceName">
                <Form.Label>Device Name</Form.Label>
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
              <Form.Group>
                <Form.Label>Select Simcard</Form.Label>
                <Form.Select
                  value={simCard}
                  onChange={(e) => {
                    setSimCard(e.target.value);
                    // Update currentSimcard to show the selected number
                    const selectedSim = simCards.find(
                      (s) => s.simcard_uid === e.target.value
                    );
                    if (selectedSim) {
                      setcurrentSimcard(selectedSim.simcard_number);
                    }
                  }}
                  required
                >
                  <option value={simCard}>
                    {simCards.find((s) => s.simcard_uid === simCard)
                      ?.simcard_number || currentSimcard}
                  </option>
                  <option value="">Select Simcard...</option>
                  {simCards.map((simcard) => (
                    <option
                      key={simcard.simcard_uid}
                      value={simcard.simcard_uid}
                    >
                      {simcard.simcard_number}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group controlId="formCarMake">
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

          <Row className="mb-3">
            <Col md={6}>
              <Form.Group controlId="formCarModel">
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
              <Form.Select
                value={clientName}
                onChange={(e) => {
                  setClientName(e.target.value);
                  // Also update clientUid if needed
                  const selectedClient = clients.find(
                    (c) => c.client_uid === e.target.value
                  );
                  if (selectedClient) {
                    setClientUid(selectedClient.client_uid);
                  }
                }}
                required
              >
                <option value={clientName}>
                  {clients.find((c) => c.client_uid === clientName)
                    ?.client_name || clientName}
                </option>
                <option value="">Select Client...</option>
                {clients.map((client) => (
                  <option key={client.client_uid} value={client.client_uid}>
                    {client.client_name}
                  </option>
                ))}
              </Form.Select>
            </Col>
          </Row>

          <Row className="mb-3">
            <Col md={6}>
              <Form.Group controlId="formVinNumber">
                <Form.Label>VIN Number</Form.Label>
                <Form.Control
                  value={vinNumber}
                  onChange={(e) => setVinNumber(e.target.value)}
                  type="text"
                  placeholder="Enter VIN number"
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="formCarType">
                <Form.Label>Select Vehicle Type</Form.Label>
                <Form.Select
                  value={carType}
                  onChange={(e) => setCarType(e.target.value)}
                  required
                >
                  <option value="">Select vehicle type</option>
                  <option value="Car">Car</option>
                  <option value="Truck">Truck</option>
                  <option value="Person">Person</option>
                  <option value="Motorcycle">Motorcycle</option>
                  <option value="CyberTruck">CyberTruck</option>
                  <option value="Animal">Animal</option>
                  <option value="Gas Station Dispenser">
                    Gas Station Dispenser
                  </option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose} disabled={isLoading}>
          Close
        </Button>
        <Button variant="primary" onClick={handleUpdate} disabled={isLoading}>
          {isLoading ? "Updating..." : "Update Device"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
