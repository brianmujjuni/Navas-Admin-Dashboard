import { useState } from "react";

import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import  InputGroup  from "react-bootstrap";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Button from "react-bootstrap/Button";
import { FaSearch } from "react-icons/fa";

export default function AccessForm() {
  const [validated, setValidated] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (event: any) => {
    const form = event.currentTarget;
    if (form.checkValidity() === false) {
      event.preventDefault();
      event.stopPropagation();
    }

    setValidated(true);
  };
  return (
    <Form noValidate validated={validated} onSubmit={handleSubmit}>
      <Row className="mb-3">
        <Col>
          <FloatingLabel
            controlId="floatingInput"
            label="Email address"
            className="mb-1"
          >
            <Form.Control placeholder="First name" type="text" required />
          </FloatingLabel>
        </Col>
      </Row>
      <Row className="mb-3">
        <Col>
          <FloatingLabel
            controlId="floatingPassword"
            label="Password"
            className="mb-1"
          >
            <Form.Control type="password" placeholder="Password" />
           
          </FloatingLabel>
        </Col>
        <Col>
          <FloatingLabel
            controlId="floatingPasswordConfirm"
            label="Confirm Password"
            className="mb-1"
          >
            <Form.Control type="password" placeholder="Confirm Password" />
          </FloatingLabel>
        </Col>
      </Row>
      <Row className="mb-3">
        <Col>
          <FloatingLabel
            controlId="hostMask"
            label="Host Mask"
            className="mb-1"
          >
            <Form.Control placeholder="Host Mask" type="text" />
          </FloatingLabel>
        </Col>
        <Col>
          <FloatingLabel controlId="creator" label="Creator" className="mb-1">
            <Form.Select aria-label="Creator">
              <option>Mujjuni Brian</option>
            </Form.Select>
          </FloatingLabel>
        </Col>
      </Row>
      <Row className="mb-3">
        <Col>
          <FloatingLabel controlId="acoount" label="Account" className="mb-1">
            <Form.Control placeholder="Account" type="text" />
          </FloatingLabel>
        </Col>
        <Col>
          <FloatingLabel
            controlId="units"
            label="Measurement Units"
            className="mb-1"
          >
            <Form.Select aria-label="Creator">
              <option>Metric</option>
              <option>U.S.</option>
              <option>Imperial</option>
              <option>Metric with gallons</option>
            </Form.Select>
          </FloatingLabel>
        </Col>
      </Row>
      <Row className="mb-3">
        <Col>
          <Form.Check
            required
            label="Can create objects"
            feedback="You must agree before submitting."
            feedbackType="invalid"
          />
        </Col>
        <Col>
          <Form.Check
            required
            label="Can change password"
            feedback="You must agree before submitting."
            feedbackType="invalid"
          />
        </Col>
        <Col>
          <Form.Check
            required
            label="Can send sms"
            feedback="You must agree before submitting."
            feedbackType="invalid"
          />
        </Col>
        <Col>
          <Form.Check
            required
            label="Enabled"
            feedback="You must agree before submitting."
            feedbackType="invalid"
          />
        </Col>
        <Col>
          <Form.Check
            required
            label="Can change settings"
            feedback="You must agree before submitting."
            feedbackType="invalid"
          />
        </Col>
      </Row>
      <Row>
        <Col className="d-flex justify-content-end">
          <Button type="submit" className="m-2 p-2">
            Submit
          </Button>
          <Button className="m-2 p-2">Close</Button>
        </Col>
      </Row>
    </Form>
  );
}
