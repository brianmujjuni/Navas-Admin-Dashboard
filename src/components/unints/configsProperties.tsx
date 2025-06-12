import { useCallback, useEffect, useState } from "react";
import { Modal, Row, Col, Form, Button, Alert } from "react-bootstrap";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import SearchableMultiSelect from "../global/SearchableFilter";

import {
  getDeviceParameter,
  TeltonikaConfigurations_List,
  UpdateDeviceConfigs,
} from "../../services/UnitsService";

interface ConfigsPropertiesProps {
  isModalOpen: boolean;
  selectedDevice: any;
  hardwareType: any;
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
  hardwareType,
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
  const [TeltonikaOptions, setTeltonikaOptions] = useState(
    TeltonikaConfigurations_List()
  );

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
          console.log("weight...", weightReadingResponse.data.weight);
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

  // function XirgoParameters_List() {
  //   const parameters = [
  //     "Select Source",
  //     "regtime",
  //     "sats",
  //     "speed",
  //     "course",
  //     "altitude",
  //     "lon",
  //     "lat",
  //     "avl_driver",
  //     "adc2",
  //     "adc6",
  //     "adc12",
  //     "adc16",
  //     "cell_id",
  //     "engine_hours",
  //     "f0",
  //     "f100",
  //     "f102",
  //     "f103",
  //     "lls_lvl_add1",
  //     "lls_lvl_add2",
  //     "lls_lvl_add3",
  //     "lls_lvl_add4",
  //     "lls_temp_add1",
  //     "lls_temp_add2",
  //     "lls_temp_add3",
  //     "lls_temp_add4",
  //     "can_taho",
  //     "dallas_id_end",
  //     "dallas_id_end_hex",
  //     "dallas_id_end_hex_raw",
  //     "engine_temp",
  //     "mcc",
  //     "mnc",
  //     "odo",
  //     "ta",
  //   ];

  //   return (
  //     <>
  //       {parameters.map((param) => (
  //         <option key={param} value={param}>
  //           {param}
  //         </option>
  //       ))}

  //       {/* Dynamically generate IN-1 to IN-16 */}
  //       {[...Array(16)].map((_, i) => (
  //         <option key={`in${i + 1}`} value={`in${i + 1}`}>
  //           IN-{i + 1}
  //         </option>
  //       ))}
  //     </>
  //   );
  // }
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
          {/* <Row md={12} className="mb-3 justify-content-end">
            
            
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
          </Row> */}
          <hr className="" />
          {/* {selectedHardware.length === 0 || selectedHardware[0] === "none" ? ( */}
          {hardwareType == "" ? (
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
                    <Form.Select
                      value={ignitionDetection}
                      onChange={(e) => setIgnitionDetection(e.target.value)}
                    >
                      {TeltonikaOptions.map((option: any, idx: number) => (
                        <option
                          key={option.value ?? idx}
                          value={option.value ?? option}
                        >
                          {option.label ?? option}
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={4}>
                  <Form.Group controlId="formDeviceName">
                    <Form.Label>Engine Blocking</Form.Label>
                    <Form.Select
                      value={engineBlocking}
                      onChange={(e) => setEngineBlocking(e.target.value)}
                    >
                      {TeltonikaOptions.map((option: any, idx: number) => (
                        <option
                          key={option.value ?? idx}
                          value={option.value ?? option}
                        >
                          {option.label ?? option}
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={4}>
                  <Form.Group controlId="formDeviceName">
                    <Form.Label>Driver Detection</Form.Label>
                    <Form.Select
                      value={driverDetection}
                      onChange={(e) => setDriverDetection(e.target.value)}
                    >
                      {TeltonikaOptions.map((option: any, idx: number) => (
                        <option
                          key={option.value ?? idx}
                          value={option.value ?? option}
                        >
                          {option.label ?? option}
                        </option>
                      ))}
                      {/* {XirgoParameters_List()} */}
                    </Form.Select>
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

                        <Form.Select
                          value={fuelConsumption}
                          onChange={(e) => setFuelConsumption(e.target.value)}
                        >
                          <option>Select source</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Fuel Level</Form.Label>
                        <Form.Select
                          value={fuelLevel}
                          onChange={(e) => setFuelLevel(e.target.value)}
                        >
                          <option>Select source</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Milage Reading</Form.Label>

                        <Form.Select
                          onChange={(e) => setMilageReading(e.target.value)}
                          value={milageReading}
                        >
                          <option>Select source</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                  </Row>
                  <Row md={12} className="mt-3">
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Engine Rotations (RPM)</Form.Label>

                        <Form.Select
                          onChange={(e) => setEngineRotations(e.target.value)}
                          value={engineRotations}
                        >
                          <option>Select source</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Temperature</Form.Label>

                        <Form.Select
                          onChange={(e) => setTemperature(e.target.value)}
                          value={temperature}
                        >
                          <option>Select source</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Weight</Form.Label>

                        <Form.Select
                          onChange={(e) => setWeight(e.target.value)}
                          value={weight}
                        ></Form.Select>
                      </Form.Group>
                    </Col>
                  </Row>
                </>
              )}

              {/*  */}

              {/* {selectedHardware[0] === "teltonika" && ( */}
              {hardwareType === "teltonika" && (
                <>
                  <Row md={12} className="mt-3">
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Din1 Work Time</Form.Label>
                        <Form.Select>
                          {TeltonikaOptions.map((option: any, idx: number) => (
                            <option
                              key={option.value ?? idx}
                              value={option.value ?? option}
                            >
                              {option.label ?? option}
                            </option>
                          ))}
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Din2 Work Time</Form.Label>
                        <Form.Select>
                          {TeltonikaOptions.map((option: any, idx: number) => (
                            <option
                              key={option.value ?? idx}
                              value={option.value ?? option}
                            >
                              {option.label ?? option}
                            </option>
                          ))}
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Din3 Work Time</Form.Label>
                        <Form.Select>
                          {TeltonikaOptions.map((option: any, idx: number) => (
                            <option
                              key={option.value ?? idx}
                              value={option.value ?? option}
                            >
                              {option.label ?? option}
                            </option>
                          ))}
                        </Form.Select>
                      </Form.Group>
                    </Col>
                  </Row>
                  <Row md={12} className="mt-3">
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Fuel Consuption</Form.Label>
                        <Form.Select>
                          {TeltonikaOptions.map((option: any, idx: number) => (
                            <option
                              key={option.value ?? idx}
                              value={option.value ?? option}
                            >
                              {option.label ?? option}
                            </option>
                          ))}
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Fuel Level</Form.Label>
                        <Form.Select>
                          {TeltonikaOptions.map((option: any, idx: number) => (
                            <option
                              key={option.value ?? idx}
                              value={option.value ?? option}
                            >
                              {option.label ?? option}
                            </option>
                          ))}
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Milage Reading</Form.Label>
                        <Form.Select>
                          {TeltonikaOptions.map((option: any, idx: number) => (
                            <option
                              key={option.value ?? idx}
                              value={option.value ?? option}
                            >
                              {option.label ?? option}
                            </option>
                          ))}
                        </Form.Select>
                      </Form.Group>
                    </Col>
                  </Row>
                  <Row md={12} className="mt-3">
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Engine RPM</Form.Label>
                        <Form.Select>
                          {TeltonikaOptions.map((option: any, idx: number) => (
                            <option
                              key={option.value ?? idx}
                              value={option.value ?? option}
                            >
                              {option.label ?? option}
                            </option>
                          ))}
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>State Of Change</Form.Label>
                        <Form.Select>
                          {TeltonikaOptions.map((option: any, idx: number) => (
                            <option
                              key={option.value ?? idx}
                              value={option.value ?? option}
                            >
                              {option.label ?? option}
                            </option>
                          ))}
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Din4 Work Time</Form.Label>
                        <Form.Select>
                          {TeltonikaOptions.map((option: any, idx: number) => (
                            <option
                              key={option.value ?? idx}
                              value={option.value ?? option}
                            >
                              {option.label ?? option}
                            </option>
                          ))}
                        </Form.Select>
                      </Form.Group>
                    </Col>
                  </Row>
                  <Row md={12} className="mt-3">
                    <Col md={6}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Temperature Reading</Form.Label>
                        <Form.Select>
                          {TeltonikaOptions.map((option: any, idx: number) => (
                            <option
                              key={option.value ?? idx}
                              value={option.value ?? option}
                            >
                              {option.label ?? option}
                            </option>
                          ))}
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Weight Reading</Form.Label>
                        <Form.Select>
                          {TeltonikaOptions.map((option: any, idx: number) => (
                            <option
                              key={option.value ?? idx}
                              value={option.value ?? option}
                            >
                              {option.label ?? option}
                            </option>
                          ))}
                        </Form.Select>
                      </Form.Group>
                    </Col>
                  </Row>
                  <Row md={12} className="mt-3">
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Custom input1</Form.Label>
                        <Form.Select>
                          {TeltonikaOptions.map((option: any, idx: number) => (
                            <option
                              key={option.value ?? idx}
                              value={option.value ?? option}
                            >
                              {option.label ?? option}
                            </option>
                          ))}
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Custom input2</Form.Label>
                        <Form.Select>
                          {TeltonikaOptions.map((option: any, idx: number) => (
                            <option
                              key={option.value ?? idx}
                              value={option.value ?? option}
                            >
                              {option.label ?? option}
                            </option>
                          ))}
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Custom input3</Form.Label>
                        <Form.Select>
                          {TeltonikaOptions.map((option: any, idx: number) => (
                            <option
                              key={option.value ?? idx}
                              value={option.value ?? option}
                            >
                              {option.label ?? option}
                            </option>
                          ))}
                        </Form.Select>
                      </Form.Group>
                    </Col>
                  </Row>
                  <Row md={12} className="mt-3">
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Custom input4</Form.Label>
                        <Form.Select>
                          {TeltonikaOptions.map((option: any, idx: number) => (
                            <option
                              key={option.value ?? idx}
                              value={option.value ?? option}
                            >
                              {option.label ?? option}
                            </option>
                          ))}
                        </Form.Select>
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
