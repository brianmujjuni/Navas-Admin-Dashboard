import { useState } from "react";
import {
  Modal,
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  ProgressBar,
  Alert,
} from "react-bootstrap";
import SearchableMultiSelect from "../global/SearchableFilter";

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
  const [billingStatus,setBillingStatus] = useState("")
  const [carType,setCarType] = useState("")
  const [vinNumber,setVinNumber] = useState("")
  const [client,setClient] = useState("")
  const [carModel,setCarModel] = useState("")
  const [carMake,setCarMake] = useState("")
  const [driverDetection,setdriverDetection] = useState("")
  const [engineBlocking,setEngineBlocking] = useState("")

  console.log(".....", selectedDevice);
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
                      type="text"
                      placeholder="Enter device name"
                      required
                    />
                  </Form.Group>
                </Col>
                <Col md={4}>
                  <Form.Group controlId="formDeviceName">
                    <Form.Label>Driver Detection</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter device name"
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
                        <Form.Label>Engine Rotations (RPM)</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter device name"
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Temperature</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter device name"
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Weight</Form.Label>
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
        <Button variant="primary">Update</Button>
      </Modal.Footer>
    </Modal>
  );
}
