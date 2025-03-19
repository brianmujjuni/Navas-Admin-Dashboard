import { useState } from "react";

import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import InputGroup from "react-bootstrap";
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
            <Form.Control placeholder="First name" type="email" required />
          </FloatingLabel>
        </Col>
      </Row>
      <Row className="mb-3">
        <Col>
          <FloatingLabel
            controlId="floatingPassword"
            label="Account Name"
            className="mb-1"
          >
            <Form.Control type="text" placeholder="Account Name" required />
          </FloatingLabel>
        </Col>
        <Col>
          <FloatingLabel
            controlId="floatingPasswordConfirm"
            label="User Name"
            className="mb-1"
          >
            <Form.Control type="text" placeholder="User Name" required />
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
            <Form.Control type="password" placeholder="Password" required />
          </FloatingLabel>
        </Col>
        <Col>
          <FloatingLabel
            controlId="floatingPasswordConfirm"
            label="Confirm Password"
            className="mb-1"
          >
            <Form.Control
              type="password"
              placeholder="Confirm Password"
              required
            />
          </FloatingLabel>
        </Col>
      </Row>
      <Row className="mb-3">
        <Col>
          <FloatingLabel
            controlId="account_type"
            label="Account Type"
            className="mb-1"
          >
            <Form.Select aria-label="Assigned Role">
              <option>super_admin</option>
            </Form.Select>
          </FloatingLabel>
        </Col>
        <Col>
          <FloatingLabel
            controlId="assinged_role"
            label="Assigned Role"
            className="mb-1"
          >
            <Form.Select aria-label="Assigned Role">
              <option>super_admin</option>
            </Form.Select>
          </FloatingLabel>
        </Col>
      </Row>
      <Row className="mb-3">
        <Col>
          <FloatingLabel controlId="root_account" label="Root Account" className="mb-1">
            <Form.Control placeholder="Root Account" type="text" required />
          </FloatingLabel>
        </Col>
        <Col>
          <FloatingLabel controlId="author" label="Author" className="mb-1">
            <Form.Control placeholder="Author" type="text" required />
          </FloatingLabel>
        </Col>
        <Col>
          <FloatingLabel controlId="billing_type" label="Billing Type" className="mb-1">
            <Form.Control placeholder="Billing Type" type="text" required />
          </FloatingLabel>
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
