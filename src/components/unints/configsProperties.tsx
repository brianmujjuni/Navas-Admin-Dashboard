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
  personalInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  account: {
    username: string;
    password: string;
    confirmPassword: string;
  };
}

export default function configsProperties({
  isModalOpen,
  onClose,
}: ConfigsPropertiesProps) {
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState<FormData>({
    personalInfo: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
    },
    address: {
      street: "",
      city: "",
      state: "",
      zipCode: "",
    },
    account: {
      username: "",
      password: "",
      confirmPassword: "",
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
      if (!formData.personalInfo.firstName.trim()) {
        newErrors.firstName = "First name is required";
      }
      if (!formData.personalInfo.lastName.trim()) {
        newErrors.lastName = "Last name is required";
      }
      if (!formData.personalInfo.email.trim()) {
        newErrors.email = "Email is required";
      } else if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.personalInfo.email)
      ) {
        newErrors.email = "Email is invalid";
      }
      if (!formData.personalInfo.phone.trim()) {
        newErrors.phone = "Phone is required";
      }
    } else if (step === 2) {
      if (!formData.address.street.trim()) {
        newErrors.street = "Street is required";
      }
      if (!formData.address.city.trim()) {
        newErrors.city = "City is required";
      }
      if (!formData.address.state) {
        newErrors.state = "State is required";
      }
      if (!formData.address.zipCode.trim()) {
        newErrors.zipCode = "Zip code is required";
      } else if (!/^\d{5}(-\d{4})?$/.test(formData.address.zipCode)) {
        newErrors.zipCode = "Zip code is invalid";
      }
    } else if (step === 3) {
      if (!formData.account.username.trim()) {
        newErrors.username = "Username is required";
      } else if (formData.account.username.length < 4) {
        newErrors.username = "Username must be at least 4 characters";
      }
      if (!formData.account.password) {
        newErrors.password = "Password is required";
      } else if (formData.account.password.length < 8) {
        newErrors.password = "Password must be at least 8 characters";
      }
      if (formData.account.password !== formData.account.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match";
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

  const progressPercentage = ((step - 1) / 3) * 100;
  return (
    <Modal show={isModalOpen} onHide={onClose} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Configurations Properties</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {step === 1 && (
          <>
            <Row md={12}>
              <Col md={4}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>IMEI Number </Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="IMEI Number"
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>Device Name </Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter device name"
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>Device Name </Form.Label>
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
      <Modal.Footer>
        <button className="btn btn-secondary" onClick={onClose}>
          Close
        </button>
      </Modal.Footer>
    </Modal>
  );
}
