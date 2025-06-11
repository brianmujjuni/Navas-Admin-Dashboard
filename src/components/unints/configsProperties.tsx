import { useCallback, useEffect, useState } from "react";
import { Modal, Row, Col, Form, Button, Alert } from "react-bootstrap";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import SearchableMultiSelect from "../global/SearchableFilter";
import {
  getDeviceParameter,
  UpdateDeviceConfigs,
} from "../../services/UnitsService";

interface ConfigsPropertiesProps {
  isModalOpen: boolean;
  selectedDevice: any;
  onClose: () => void;
}

const hardwareOptions = [
  { value: "none", label: "None" },
  { value: "xirgo_global", label: "Xirgo Global" },
  { value: "teltonika", label: "Teltonika" },
  { value: "wetrack2_gt06protocal", label: "Wetrack2 / GT06 Protocal" },
];
export default function configsProperties({
  isModalOpen,
  selectedDevice,
  onClose,
}: ConfigsPropertiesProps) {
  const [selectedHardware, setSelectedHardware] = useState<string[]>([]);
  const [ignitionDetection, setIgnitionDetection] = useState("");
  const [engineBlocking, setEngineBlocking] = useState("");
  const [driverDetection, setDriverDetection] = useState("");
  const [fuelConsumption, setFuelConsumption] = useState("");
  const [fuelLevel, setFuelLevel] = useState("");
  const [milageReading, setMilageReading] = useState("");
  const [engineRotations, setEngineRotations] = useState("");
  const [temperature, setTemperature] = useState("");
  const [weight, setWeight] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchDeviceConfig = async () => {
      setIsLoading(true);
      try {
        // const response = await getDeviceParameter(selectedDevice,"driver_detection");
        const [
          driverDetctionResponse,
          ignitionDetectionResponse,
          engineBlockingResponse,
          fuelConsumptionResponse,
          fuelLevelResponse,
          milageReadingResponse,
          engineRpmResponse,
          temperatureReadingResponse,
          weightReadingResponse,
        ] = await Promise.all([
          getDeviceParameter(selectedDevice, "driver_detection"),
          getDeviceParameter(selectedDevice, "ignition_detection"),
          getDeviceParameter(selectedDevice, "engine_blocking_state"),
          getDeviceParameter(selectedDevice, "fuel_consumption"),
          getDeviceParameter(selectedDevice, "fuel_level"),
          getDeviceParameter(selectedDevice, "mileage_reading"),
          getDeviceParameter(selectedDevice, "engine_rpm"),
          getDeviceParameter(selectedDevice, "temprature"),
          getDeviceParameter(selectedDevice, "weight"),
        ]);
        if (driverDetctionResponse.data) {
          setDriverDetection(driverDetctionResponse?.data?.driver_detection);
        }
        ///
        if (ignitionDetectionResponse) {
          const ignitionValue =
            ignitionDetectionResponse?.data?.ignition_detection === "no-config"
              ? ""
              : ignitionDetectionResponse?.data?.ignition_detection;
          setIgnitionDetection(ignitionValue);
        }
        ///
        if (engineBlockingResponse) {
          const engineBlockingValue =
            engineBlockingResponse?.data?.engine_blocking_state === "no-config"
              ? ""
              : engineBlockingResponse?.data?.engine_blocking_state;

          setEngineBlocking(engineBlockingValue);
        }
        ///
        if (fuelConsumptionResponse) {
          // console.log("fuel consumption", fuelConsumptionResponse?.data.fuel_consumption);
          const fuelConsumptionValue =
            fuelConsumptionResponse?.data.fuel_consumption === "no-config"
              ? ""
              : fuelConsumptionResponse?.data?.fuel_consumption;
          setFuelConsumption(fuelConsumptionValue);
        }
        ///
        if (fuelLevelResponse) {
          const fuelLevelValue =
            fuelLevelResponse?.data?.fuel_level === "no-config"
              ? ""
              : fuelLevelResponse?.data?.fuel_level;
          setFuelLevel(fuelLevelValue);
        }
        ///
        if (milageReadingResponse) {
          // console.log("milage reading", milageReadingResponse?.data.mileage_reading);
          const meleageReadingValue =
            milageReadingResponse?.data?.mileage_reading === "no-config"
              ? ""
              : milageReadingResponse?.data?.mileage_reading;
          setMilageReading(meleageReadingValue);
        }
        ///
        if (engineRpmResponse) {
          // console.log("engine rotation", engineRpmResponse?.data.engine_rpm);
          const rpmValue =
            engineRpmResponse?.data?.engine_rpm === "no-config"
              ? ""
              : engineRpmResponse?.data?.engine_rpm;
          setEngineRotations(rpmValue);
        }
        ///
        if (temperatureReadingResponse) {
          // console.log("engine rotation", engineRpmResponse?.data.engine_rpm);
          const temperatureValue =
            temperatureReadingResponse?.data?.temprature === "no-config"
              ? ""
              : temperatureReadingResponse?.data?.temprature;
          setTemperature(temperatureValue);
        }
        if (weightReadingResponse) {
          console.log('weight...',weightReadingResponse.data.weight)
          const weightValue = (weightReadingResponse.data.weight =
            weightReadingResponse?.data?.weight === "no-config"
              ? ""
              : weightReadingResponse?.data?.weight);

          setWeight(weightValue);
        }
      } catch (error) {
        if (error instanceof Error) {
          console.log(error.message);
        } else {
          console.log(error);
        }
      } finally {
        setIsLoading(false);
      }
    };
    fetchDeviceConfig();
  }, [selectedDevice]);

  const handleConfigUpdate = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await UpdateDeviceConfigs();
      if (response) {
        toast.success("Device configurations updated successfully", {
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
  }, []);
  return (
    <Modal show={isModalOpen} onHide={onClose} centered size="xl">
      <Modal.Header
        closeButton
        style={{ backgroundColor: "#4b98a0", color: "white" }}
      >
        <Modal.Title>Configurations Properties</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <>
          <Row md={12} className="mb-3 justify-content-end">
            {" "}
            {/* Aligns entire row to right */}
            <Col md={6}>
              <Form.Group controlId="formDeviceName">
                <Form.Label>Select Hardware</Form.Label>
                <SearchableMultiSelect
                  options={hardwareOptions}
                  selectedValues={selectedHardware}
                  onChange={setSelectedHardware}
                  placeholder="Select Hardware"
                  searchPlaceholder="Select Hardware..."
                />
              </Form.Group>
            </Col>
          </Row>
          <hr className="" />
          {selectedHardware.length === 0 || selectedHardware[0] === "none" ? (
            <Row md={12} className="mt-3">
              <Col md={12}>
                <Alert variant="info">
                  Please select a hardware type to see configuration options.
                </Alert>
              </Col>
            </Row>
          ) : (
            <>
              <Row md={12} className="step-content">
                <Col md={4}>
                  <Form.Group controlId="formDeviceName">
                    <Form.Label>Ignition Detection</Form.Label>
                    <Form.Control
                      value={ignitionDetection}
                      onChange={(e) => setIgnitionDetection(e.target.value)}
                      type="text"
                      placeholder="Ignition Detection"
                      required
                    />
                  </Form.Group>
                </Col>
                <Col md={4}>
                  <Form.Group controlId="formDeviceName">
                    <Form.Label>Engine Blocking</Form.Label>
                    <Form.Control
                      value={engineBlocking}
                      onChange={(e) => setEngineBlocking(e.target.value)}
                      type="text"
                      placeholder="Enter Engine Blocking"
                      required
                    />
                  </Form.Group>
                </Col>
                <Col md={4}>
                  <Form.Group controlId="formDeviceName">
                    <Form.Label>Driver Detection</Form.Label>
                    <Form.Control
                      value={driverDetection}
                      onChange={(e) => setDriverDetection(e.target.value)}
                      type="text"
                      placeholder="Enter driver detection"
                      required
                    />
                  </Form.Group>
                </Col>
              </Row>
              {/*  */}
              {selectedHardware[0] === "xirgo_global" && (
                <>
                  <Row md={12} className="mt-3">
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Fuel Consumption</Form.Label>
                        <Form.Control
                          value={fuelConsumption}
                          onChange={(e) => setFuelConsumption(e.target.value)}
                          type="text"
                          placeholder="Enter Fuel Consumption"
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Fuel Level</Form.Label>
                        <Form.Control
                          value={fuelLevel}
                          onChange={(e) => setFuelLevel(e.target.value)}
                          type="text"
                          placeholder="Enter fuel level"
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Milage Reading</Form.Label>
                        <Form.Control
                          onChange={(e) => setMilageReading(e.target.value)}
                          value={milageReading}
                          type="text"
                          placeholder="Enter mileage reading"
                          required
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  <Row md={12} className="mt-3">
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Engine Rotations (RPM)</Form.Label>
                        <Form.Control
                          onChange={(e) => setEngineRotations(e.target.value)}
                          value={engineRotations}
                          type="text"
                          placeholder="Enter engine rotations"
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Temperature</Form.Label>
                        <Form.Control
                          onChange={(e) => setTemperature(e.target.value)}
                          value={temperature}
                          type="text"
                          placeholder="Enter device temperature"
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Weight</Form.Label>
                        <Form.Control
                          onChange={(e) => setWeight(e.target.value)}
                          value={weight}
                          type="text"
                          placeholder="Enter device weight"
                          required
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                </>
              )}

              {/*  */}

              {selectedHardware[0] === "teltonika" && (
                <>
                  <Row md={12} className="mt-3">
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Din1 Work Time</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter device name"
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Din2 Work Time</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter device name"
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Din3 Work Time</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter device name"
                          required
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  <Row md={12} className="mt-3">
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Fuel Consuption</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter device name"
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Fuel Level</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter device name"
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Milage Reading</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter device name"
                          required
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  <Row md={12} className="mt-3">
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Engine RPM</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter device name"
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>State Of Change</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter device name"
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Din4 Work Time</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter device name"
                          required
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  <Row md={12} className="mt-3">
                    <Col md={6}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Temperature Reading</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter device name"
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Weight Reading</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter device name"
                          required
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  <Row md={12} className="mt-3">
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Custom input1</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter device name"
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Custom input2</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter device name"
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Custom input3</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter device name"
                          required
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  <Row md={12} className="mt-3">
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Custom input4</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter device name"
                          required
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                </>
              )}
            </>
          )}
        </>
      </Modal.Body>
      <Modal.Footer className="d-flex justify-content-between">
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
        <Button
          variant="primary"
          onClick={handleConfigUpdate}
          disabled={isLoading}
        >
          {isLoading ? "Updating..." : "Update Device"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
