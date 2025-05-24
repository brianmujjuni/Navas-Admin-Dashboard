import { Button, Col, Form, Modal, Row } from "react-bootstrap";

interface UpdateDevicesProps {
  isModalOpen: boolean;
  onClose: () => void;
}
export default function updateUnits({
  isModalOpen,
  onClose,
}: UpdateDevicesProps) {
  return (
    <>
      <Modal show={isModalOpen} onHide={onClose} centered size="lg">
        <Modal.Header closeButton style={{ backgroundColor: "#4b98a0", color: "white" }}>
          <Modal.Title>Update Device Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="mb-3">
            <Row md={12}>
              <Col md={4}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>Device Name</Form.Label>
                  <Form.Control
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
                    type="text"
                    placeholder="Enter car model"
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>Select Client</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Select Client"
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row md={12} className="mt-3">
              <Col md={6}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>Vin Number</Form.Label>
                  <Form.Control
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
          <Button variant="primary">Update Device</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
