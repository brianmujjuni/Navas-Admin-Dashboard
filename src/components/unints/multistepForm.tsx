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

interface ConfigsPropertiesProps {
  isModalOpen: boolean;
  onClose: () => void;
}
interface FormData {
  deviceProperties: {
    imeiNumber: string;
    deviceName: string;
    simCard: string;
    carMake: string;
    carModel: string;
    client: string;
    vinNumber: string;
    unitType: string;
    billingPlan: string;
  };
  parameterConfiguration: {
    ignitionDetection: string;
    engineBlocking: string;
    driverDetection: string;
    fuelConsumption: string;
    fuelLevel: string;
    milageReading: string;
    engineRotations: string;
    temperature: string;
    weight: string;
  };
}

export default function configsProperties({
  isModalOpen,
  onClose,
}: ConfigsPropertiesProps) {
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState<FormData>({
    deviceProperties: {
      imeiNumber: "",
      deviceName: "",
      simCard: "",
      carMake: "",
      carModel: "",
      client: "",
      vinNumber: "",
      unitType: "",
      billingPlan: "",
    },
    parameterConfiguration: {
      ignitionDetection: "",
      engineBlocking: "",
      driverDetection: "",
      fuelConsumption: "",
      fuelLevel: "",
      milageReading: "",
      engineRotations: "",
      temperature: "",
      weight: "",
    },
  });
  const states = [
    "Alabama",
    "Alaska",
    "Arizona",
    "Arkansas",
    "California",
    "Colorado",
    "Connecticut",
    "Delaware",
    "Florida",
    "Georgia",
    "Hawaii",
    "Idaho",
    "Illinois",
    "Indiana",
    "Iowa",
    "Kansas",
    "Kentucky",
    "Louisiana",
    "Maine",
    "Maryland",
    "Massachusetts",
    "Michigan",
    "Minnesota",
    "Mississippi",
    "Missouri",
    "Montana",
    "Nebraska",
    "Nevada",
    "New Hampshire",
    "New Jersey",
    "New Mexico",
    "New York",
    "North Carolina",
    "North Dakota",
    "Ohio",
    "Oklahoma",
    "Oregon",
    "Pennsylvania",
    "Rhode Island",
    "South Carolina",
    "South Dakota",
    "Tennessee",
    "Texas",
    "Utah",
    "Vermont",
    "Virginia",
    "Washington",
    "West Virginia",
    "Wisconsin",
    "Wyoming",
  ];
  const validateStep = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.deviceProperties.imeiNumber.trim()) {
        newErrors.imeiNumber = "IMEI number is required";
      }
      if (!formData.deviceProperties.deviceName.trim()) {
        newErrors.deviceName = "Device name is required";
      }
      if (!formData.deviceProperties.simCard.trim()) {
        newErrors.simCard = "Simcard is required";
      }
      if (!formData.deviceProperties.carMake.trim()) {
        newErrors.carMake = "Car make is required";
      }
      if (!formData.deviceProperties.carModel.trim()) {
        newErrors.carModel = "Car model is required";
      }
      if (!formData.deviceProperties.client.trim()) {
        newErrors.client = "Client is required";
      }
      if (!formData.deviceProperties.vinNumber.trim()) {
        newErrors.vinNumber = "Vin number is required";
      }
      if (!formData.deviceProperties.unitType.trim()) {
        newErrors.unitType = "Unit Type is required";
      }
      if (!formData.deviceProperties.billingPlan.trim()) {
        newErrors.billingPlan = "Billing Plan is required";
      }
    } else if (step === 2) {
      if (!formData.parameterConfiguration.ignitionDetection.trim()) {
        newErrors.ignitionDetection = "Ignition Detection is required";
      }
      if (!formData.parameterConfiguration.engineBlocking.trim()) {
        newErrors.engineBlocking = "Engine Blocking is required";
      }
      if (!formData.parameterConfiguration.driverDetection.trim()) {
        newErrors.driverDetection = "Driver Detection is required";
      }
      if (!formData.parameterConfiguration.fuelConsumption.trim()) {
        newErrors.fuelConsumption = "Fuel Consumption is required";
      } 
      if (!formData.parameterConfiguration.fuelLevel.trim()) {
        newErrors.fuelLevel = "Fuel Level is required";
      } 
       if (!formData.parameterConfiguration.milageReading.trim()) {
        newErrors.milageReading = "Milage Reading is required";
      } 
       if (!formData.parameterConfiguration.engineRotations.trim()) {
        newErrors.engineRotations = "Engine Rotations is required";
      } 
      if (!formData.parameterConfiguration.temperature.trim()) {
        newErrors.temperature = "Zip code is required";
      } 
       if (!formData.parameterConfiguration.weight.trim()) {
        newErrors.weight = "Weight is required";
      } 
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    const [section, field] = name.split(".");

    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section as keyof FormData],
        [field]: value,
      },
    }));
  };

  const nextStep = () => {
    if (validateStep()) {
      setStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    setStep((prev) => prev - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep()) {
      // Form submission logic here
      console.log("Form submitted:", formData);
      setStep(4); // Show success step
    }
  };

  const progressPercentage = ((step - 1) / 2) * 100;
  return (
    <Modal show={isModalOpen} onHide={onClose} centered size="lg">
      <Modal.Header
        closeButton
        style={{ backgroundColor: "#4b98a0", color: "white" }}
      >
        <Modal.Title>Configurations Properties</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <ProgressBar now={progressPercentage} className="mb-4" />

        {step === 1 && (
          <>
            <Row md={12} className="step-content">
              <Col md={4}>
                <Form.Group controlId="formImeiNumber">
                  <Form.Label>IMEI Number</Form.Label>
                  <Form.Control
                    type="text"
                    name="deviceProperties.imeiNumber"
                    placeholder="IMEI Number"
                    required
                    value={formData.deviceProperties.imeiNumber}
                    onChange={handleChange}
                    isInvalid={!!errors.imeiNumber}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.imeiNumber}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>Device Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="deviceProperties.deviceName"
                    placeholder="Enter device name"
                    required
                    value={formData.deviceProperties.deviceName}
                    onChange={handleChange}
                    isInvalid={!!errors.deviceName}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.deviceName}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="formSimCard">
                  <Form.Label>Simcard</Form.Label>
                  <Form.Control
                    type="text"
                    name="deviceProperties.simCard"
                    placeholder="Enter simcard"
                    required
                    value={formData.deviceProperties.simCard}
                    onChange={handleChange}
                    isInvalid={!!errors.simCard}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.simCard}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>
            <Row md={12} className="mt-3">
              <Col md={4}>
                <Form.Group controlId="formCarMake">
                  <Form.Label>Car Make</Form.Label>
                  <Form.Control
                    type="text"
                    name="deviceProperties.carMake"
                    placeholder="Enter car make"
                    required
                    value={formData.deviceProperties.carMake}
                    onChange={handleChange}
                    isInvalid={!!errors.carMake}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.carMake}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="formCarModel">
                  <Form.Label>Car Model</Form.Label>
                  <Form.Control
                    type="text"
                    name="deviceProperties.carModel"
                    placeholder="Enter car model"
                    required
                    value={formData.deviceProperties.carModel}
                    onChange={handleChange}
                    isInvalid={!!errors.carModel}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.carModel}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="formClient">
                  <Form.Label>Search Client</Form.Label>
                  <Form.Control
                    type="text"
                    name="deviceProperties.client"
                    placeholder="Enter client name"
                    required
                    value={formData.deviceProperties.client}
                    onChange={handleChange}
                    isInvalid={!!errors.client}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.client}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>
            <Row md={12} className="mt-3">
              <Col md={4}>
                <Form.Group controlId="formVinNumber">
                  <Form.Label>Vin Number</Form.Label>
                  <Form.Control
                    type="text"
                    name="deviceProperties.vinNumber"
                    placeholder="Enter vin number"
                    required
                    value={formData.deviceProperties.vinNumber}
                    onChange={handleChange}
                    isInvalid={!!errors.vinNumber}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.vinNumber}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="formUnitType">
                  <Form.Label>Unit Type</Form.Label>
                  <Form.Control
                    type="text"
                    name="deviceProperties.unitType"
                    placeholder="Enter unit type"
                    required
                    value={formData.deviceProperties.unitType}
                    onChange={handleChange}
                    isInvalid={!!errors.unitType}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.unitType}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="formBillingPlan">
                  <Form.Label>Billing Plan</Form.Label>
                  <Form.Control
                    type="text"
                    name="deviceProperties.billingPlan"
                    placeholder="Enter billing plan"
                    required
                    value={formData.deviceProperties.billingPlan}
                    onChange={handleChange}
                    isInvalid={!!errors.billingPlan}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.billingPlan}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>
          </>
        )}
        {/* Step 2 remains the same */}
        {step === 2 && (
          <>
            <Row md={12} className="step-content">
              <Col md={4}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>Ignition Detection</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="IMEI Number"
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
            <Row md={12} className="mt-3">
              <Col md={4}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>Car Make</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter device name"
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>Car Model</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter device name"
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>Search Client</Form.Label>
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
                  <Form.Label>Vin Number</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter device name"
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>Unit Type</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter device name"
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>Billing Plan</Form.Label>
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
      </Modal.Body>
      <Modal.Footer className="d-flex justify-content-between">
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
        <div>
          {step > 1 && (
            <Button
              variant="outline-secondary"
              onClick={prevStep}
              className="me-2"
            >
              Previous
            </Button>
          )}
          {step < 3 ? (
            <Button variant="primary" onClick={nextStep}>
              Next
            </Button>
          ) : (
            <Button variant="success" onClick={handleSubmit}>
              Submit
            </Button>
          )}
        </div>
      </Modal.Footer>
    </Modal>
  );
}
