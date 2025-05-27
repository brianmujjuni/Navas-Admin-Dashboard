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

export default function configsProperties({
  isModalOpen,
  onClose,
}: ConfigsPropertiesProps) {
  return (
    <Modal show={isModalOpen} onHide={onClose} centered size="lg">
      <Modal.Header
        closeButton
        style={{ backgroundColor: "#4b98a0", color: "white" }}
      >
        <Modal.Title>Configurations Properties</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {/* Step 2 remains the same */}

        <>
          <Row md={12} className="step-content">
            <Col md={4}>
              <Form.Group controlId="formDeviceName">
                <Form.Label>Ignition Detection</Form.Label>
                <Form.Control type="text" placeholder="IMEI Number" required />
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
      </Modal.Body>
      <Modal.Footer className="d-flex justify-content-between">
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
