import { useCallback, useEffect, useState } from "react";
import { Modal, Row, Col, Form, Button, Alert } from "react-bootstrap";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import SearchableMultiSelect from "../global/SearchableFilter";

import {
  getDeviceParameter,
  TeltonikaConfigurations_List,
  UpdateDeviceConfigs,
  XirgoParameters_List,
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
  const [din1WorkTime, setDin1WorkTime] = useState("");
  const [din2WorkTime, setDin2WorkTime] = useState("");
  const [din3WorkTime, setDin3WorkTime] = useState("");
  const [din4WorkTime, setDin4WorkTime] = useState("");
  const [stateOfChange, setStateOfChange] = useState("");
  const [customInput1, setCustomInput1] = useState("");
  const [customInput2, setCustomInput2] = useState("");
  const [customInput3, setCustomInput3] = useState("");
  const [customInput4, setCustomInput4] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  ///list of all teltonika configurations
  const [TeltonikaOptions, setTeltonikaOptions] = useState(
    TeltonikaConfigurations_List()
  );
  /// list of all xirgo configurations
  const [XirgoOptions, setXirgoOptions] = useState(XirgoParameters_List());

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
          stateOfChangeResponse,
          din1WorktimeFormularResponse,
          din2WorktimeFormularResponse,
          din3WorktimeFormularResponse,
          din4WorktimeFormularResponse,
          customInput1FormularResponse,
          customInput2FormularResponse,
          customInput3FormularResponse,
          customInput4FormularResponse,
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
          getDeviceParameter(selectedDevice, "state_change"),
          getDeviceParameter(selectedDevice, "din1_working_time"),
          getDeviceParameter(selectedDevice, "din2_working_time"),
          getDeviceParameter(selectedDevice, "din3_working_time"),
          getDeviceParameter(selectedDevice, "din4_working_time"),
          getDeviceParameter(selectedDevice, "custom_input1"),
          getDeviceParameter(selectedDevice, "custom_input2"),
          getDeviceParameter(selectedDevice, "custom_input3"),
          getDeviceParameter(selectedDevice, "custom_input4"),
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
          const weightValue = (weightReadingResponse.data.weight =
            weightReadingResponse?.data?.weight === "no-config"
              ? ""
              : weightReadingResponse?.data?.weight);

          setWeight(weightValue);
        }
        if (stateOfChangeResponse) {
          // console.log("...", stateOfChangeResponse);

          const stateOfChangeValue = (stateOfChangeResponse.data.state_change =
            stateOfChangeResponse.data.state_change === "no-config"
              ? ""
              : stateOfChangeResponse.data.state_change);

          setStateOfChange(stateOfChangeValue);
        }

        if (din1WorktimeFormularResponse) {
          // console.log("...", din1WorktimeFormularResponse);

          const din1value =
            (din1WorktimeFormularResponse.data.din1_working_time =
              din1WorktimeFormularResponse.data.din1_working_time ===
              "no-config"
                ? ""
                : din1WorktimeFormularResponse.data.din1_working_time);

          setDin1WorkTime(din1value);
        }
        if (din2WorktimeFormularResponse) {
          // console.log("...", din2WorktimeFormularResponse);

          const din2value =
            (din2WorktimeFormularResponse.data.din2_working_time =
              din2WorktimeFormularResponse.data.din2_working_time ===
              "no-config"
                ? ""
                : din2WorktimeFormularResponse.data.din2_working_time);

          setDin2WorkTime(din2value);
        }
        if (din3WorktimeFormularResponse) {
          // console.log("...", din3WorktimeFormularResponse);

          const din3value =
            (din3WorktimeFormularResponse.data.din3_worktime_formular =
              din3WorktimeFormularResponse.data.din3_worktime_formular ===
              "no-config"
                ? ""
                : din3WorktimeFormularResponse.data.din3_working_time);

          setDin3WorkTime(din3value);
        }
        if (din4WorktimeFormularResponse) {
          // console.log("...", din4WorktimeFormularResponse);

          const din4value =
            (din4WorktimeFormularResponse.data.din4_working_time =
              din4WorktimeFormularResponse.data.din4_working_time ===
              "no-config"
                ? ""
                : din4WorktimeFormularResponse.data.din4_working_time);

          setDin4WorkTime(din4value);
        }
        //
        if (customInput1FormularResponse) {
          // console.log("...", customInput1FormularResponse);

          const customInput1value =
            (customInput1FormularResponse.data.custom_input1 =
              customInput1FormularResponse.data.custom_input1 === "no-config"
                ? ""
                : customInput1FormularResponse.data.custom_input1);

          setCustomInput1(customInput1value);
        }
        if (customInput2FormularResponse) {
          // console.log("...", customInput2FormularResponse);

          const customInput2value =
            (customInput2FormularResponse.data.custom_input2 =
              customInput2FormularResponse.data.custom_input2 === "no-config"
                ? ""
                : customInput2FormularResponse.data.custom_input2);

          setCustomInput2(customInput2value);
        }
        if (customInput3FormularResponse) {
          // console.log("...", customInput3FormularResponse);

          const customInput3value =
            (customInput3FormularResponse.data.custom_input3 =
              customInput3FormularResponse.data.custom_input3 === "no-config"
                ? ""
                : customInput3FormularResponse.data.custom_input3);

          setCustomInput3(customInput3value);
        }
        if (customInput4FormularResponse) {
          // console.log("...", customInput4FormularResponse);

          const customInput4value =
            (customInput4FormularResponse.data.custom_input4 =
              customInput4FormularResponse.data.custom_input4 === "no-config"
                ? ""
                : customInput4FormularResponse.data.custom_input4);

          setCustomInput3(customInput4value);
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
      setIsUpdating(true);
      const UpdateData = {
        device_imei: selectedDevice || "",
        custom_input1: customInput1 || "no-config",
        custom_input2: customInput2 || "no-config",
        custom_input3: customInput3 || "no-config",
        custom_input4: customInput4 || "no-config",
        ignition_detect: ignitionDetection || "no-config",
        engine_blocking: engineBlocking || "no-config",
        driver_detection: driverDetection || "no-config",
        din1_work_time: din1WorkTime || "no-config",
        din2_work_time: din2WorkTime || "no-config",
        din3_work_time: din3WorkTime || "no-config",
        din4_work_time: din4WorkTime || "no-config",
        engine_rpm: engineRotations || "no-config",
        fuel_consumption: fuelConsumption || "no-config",
        fuel_level: fuelLevel || "no-config",
        milage_reading: milageReading || "no-config",
        state_of_change: stateOfChange || "no-config",
        temperature_reading: temperature || "no-config",
        weight_reading: weight || "no-config",
      };
      const response = await UpdateDeviceConfigs(UpdateData);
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
      setIsUpdating(false);
    }
  }, [
    selectedDevice,
    customInput1,
    customInput2,
    customInput3,
    customInput4,
    ignitionDetection,
    engineBlocking,
    driverDetection,
    din1WorkTime,
    din2WorkTime,
    din3WorkTime,
    din4WorkTime,
    engineRotations,
    fuelConsumption,
    fuelLevel,
    milageReading,
    stateOfChange,
    temperature,
    weight,
    onClose,
  ]);

  return (
    <Modal show={isModalOpen} onHide={onClose} centered size="xl" backdrop="static">
      <Modal.Header
        closeButton
        style={{ backgroundColor: "#4b98a0", color: "white" }}
      >
        <Modal.Title>Configurations Properties</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <>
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
                      {hardwareType === "teltonika"
                        ? TeltonikaOptions.map((option: any, idx: number) => (
                            <option
                              key={option.value ?? idx}
                              value={option.value ?? option}
                            >
                              {option.label ?? option}
                            </option>
                          ))
                        : XirgoOptions.map((option: any, idx: number) => (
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
                      {hardwareType === "teltonika"
                        ? TeltonikaOptions.map((option: any, idx: number) => (
                            <option
                              key={option.value ?? idx}
                              value={option.value ?? option}
                            >
                              {option.label ?? option}
                            </option>
                          ))
                        : XirgoOptions.map((option: any, idx: number) => (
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
                      {hardwareType === "teltonika"
                        ? TeltonikaOptions.map((option: any, idx: number) => (
                            <option
                              key={option.value ?? idx}
                              value={option.value ?? option}
                            >
                              {option.label ?? option}
                            </option>
                          ))
                        : XirgoOptions.map((option: any, idx: number) => (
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
              {/*  */}
              {hardwareType === "xirgo_global" && (
                <>
                  <Row md={12} className="mt-3">
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Fuel Consumption</Form.Label>

                        <Form.Select
                          value={fuelConsumption}
                          onChange={(e) => setFuelConsumption(e.target.value)}
                        >
                          {XirgoOptions.map((option: any, idx: number) => (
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
                        <Form.Select
                          value={fuelLevel}
                          onChange={(e) => setFuelLevel(e.target.value)}
                        >
                          {XirgoOptions.map((option: any, idx: number) => (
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

                        <Form.Select
                          onChange={(e) => setMilageReading(e.target.value)}
                          value={milageReading}
                        >
                          {XirgoOptions.map((option: any, idx: number) => (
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
                        <Form.Label>Engine Rotations (RPM)</Form.Label>

                        <Form.Select
                          onChange={(e) => setEngineRotations(e.target.value)}
                          value={engineRotations}
                        >
                          {XirgoOptions.map((option: any, idx: number) => (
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
                        <Form.Label>Temperature</Form.Label>

                        <Form.Select
                          onChange={(e) => setTemperature(e.target.value)}
                          value={temperature}
                        >
                          {XirgoOptions.map((option: any, idx: number) => (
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
                        <Form.Label>Weight</Form.Label>

                        <Form.Select
                          onChange={(e) => setWeight(e.target.value)}
                          value={weight}
                        >
                          {XirgoOptions.map((option: any, idx: number) => (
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

              {/*  */}

              {/* {selectedHardware[0] === "teltonika" && ( */}
              {hardwareType === "teltonika" && (
                <>
                  <Row md={12} className="mt-3">
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Din1 Work Time</Form.Label>
                        <Form.Select
                          value={din1WorkTime}
                          onChange={(e) => setDin1WorkTime(e.target.value)}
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
                        <Form.Label>Din2 Work Time</Form.Label>
                        <Form.Select
                          value={din2WorkTime}
                          onChange={(e) => setDin2WorkTime(e.target.value)}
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
                        <Form.Label>Din3 Work Time</Form.Label>
                        <Form.Select
                          value={din3WorkTime}
                          onChange={(e) => setDin3WorkTime(e.target.value)}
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
                  </Row>
                  <Row md={12} className="mt-3">
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Fuel Consuption</Form.Label>
                        <Form.Select
                          value={fuelConsumption}
                          onChange={(e) => setFuelConsumption(e.target.value)}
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
                        <Form.Label>Fuel Level</Form.Label>
                        <Form.Select
                          value={fuelLevel}
                          onChange={(e) => setFuelLevel(e.target.value)}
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
                        <Form.Label>Milage Reading</Form.Label>
                        <Form.Select
                          value={milageReading}
                          onChange={(e) => setMilageReading(e.target.value)}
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
                  </Row>
                  <Row md={12} className="mt-3">
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Engine RPM</Form.Label>
                        <Form.Select
                          value={engineRotations}
                          onChange={(e) => setEngineRotations(e.target.value)}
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
                        <Form.Label>State Of Change</Form.Label>
                        <Form.Select
                          value={stateOfChange}
                          onChange={(e) => setStateOfChange(e.target.value)}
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
                        <Form.Label>Din4 Work Time</Form.Label>
                        <Form.Select
                          value={din4WorkTime}
                          onChange={(e) => setDin4WorkTime(e.target.value)}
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
                  </Row>
                  <Row md={12} className="mt-3">
                    <Col md={6}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Temperature Reading</Form.Label>
                        <Form.Select
                          value={temperature}
                          onChange={(e) => setTemperature(e.target.value)}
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
                    <Col md={6}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Weight Reading</Form.Label>
                        <Form.Select
                          value={weight}
                          onChange={(e) => setWeight(e.target.value)}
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
                  </Row>
                  <Row md={12} className="mt-3">
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Custom input1</Form.Label>
                        <Form.Select
                          value={customInput1}
                          onChange={(e) => setCustomInput1(e.target.value)}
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
                        <Form.Label>Custom input2</Form.Label>
                        <Form.Select
                          value={customInput2}
                          onChange={(e) => setCustomInput2(e.target.value)}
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
                        <Form.Label>Custom input3</Form.Label>
                        <Form.Select
                          value={customInput3}
                          onChange={(e) => setCustomInput3(e.target.value)}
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
                  </Row>
                  <Row md={12} className="mt-3">
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Custom input4</Form.Label>
                        <Form.Select
                          value={customInput4}
                          onChange={(e) => setCustomInput4(e.target.value)}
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
          disabled={isUpdating}
        >
          {isUpdating ? "Updating..." : "Update Device"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
