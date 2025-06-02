import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import InputGroup from "react-bootstrap/InputGroup";
import { FaSearch, FaSortAlphaDown } from "react-icons/fa";
import FloatingLabel from "react-bootstrap/FloatingLabel";

import Button from "react-bootstrap/Button";
import { useState } from "react";
import { Card, ListGroup } from "react-bootstrap";

type SelectOptions =
  | "Name"
  | "Creator"
  | "Account"
  | "Unit Group"
  | "Unique ID";

type selectoptions2 = "Units" | "Resources";

const options: SelectOptions[] = [
  "Name",
  "Creator",
  "Account",
  "Unit Group",
  "Unique ID",
];

const options2: selectoptions2[] = ["Units", "Resources"];

export default function AccesRoles() {
  const [searchTerm, setSearchTerm] = useState("");
  const [noAccess, setnoAccess] = useState(false);
  const [fullAccess, setfullAccess] = useState(false);
  const [readOnly, setreadOnly] = useState(false);


  const handleNoAccess = () => {
    setnoAccess(!noAccess);
    setfullAccess(false);
    setreadOnly(false);
  };
  const handleFullAccess = () => {
    setfullAccess(!fullAccess);
    setnoAccess(false);
    setreadOnly(false);
  };
  const handleReadOnly = () => {
    setreadOnly(!readOnly);
    setnoAccess(false);
    setfullAccess(false);
  };
  const handleSearch = (e: any) => {
    setSearchTerm(e.target.value);
    // Add your search logic here
  };
  return (
    <Row className="m-auto">
      <Col md={4}>
        <Row className="mb-3">
          <Col>
            <Form.Select aria-label="Default select example">
              {options2.map((option, index) => (
                <option
                  key={option}
                  value={index === 0 ? "" : index.toString()} // Using empty string for default "Name" option
                >
                  {option}
                </option>
              ))}
            </Form.Select>
          </Col>
        </Row>
        <Row className="mb-3 align-items-center">
          <Col>
            <Form.Select aria-label="Default select example">
              {options.map((option, index) => (
                <option
                  key={option}
                  value={index === 0 ? "" : index.toString()} // Using empty string for default "Name" option
                >
                  {option}
                </option>
              ))}
            </Form.Select>
          </Col>
        </Row>
        <Row className="mb-3 align-items-center">
          <Col>
            <div className="d-flex align-items-center justify-content-between gap-3">
              <FaSortAlphaDown size={24} />
              <InputGroup className="flex-grow-1" style={{ maxWidth: "500px" }}>
                <InputGroup.Text id="basic-addon2">
                  <FaSearch />
                </InputGroup.Text>
                <Form.Control
                  type="text"
                  placeholder="Search..."
                  aria-label="Search"
                  aria-describedby="basic-addon2"
                />
              </InputGroup>
            </div>
          </Col>
        </Row>
        <Row>
          <Col>
            <Card className="mb-3">
              <Card.Header>
                <h3 className="mb-0 text-start">Units</h3>
                <hr className="border border-danger border-1 opacity-50" />
              </Card.Header>

              <ListGroup
                variant="flush"
                style={{ maxHeight: "200px", overflowY: "auto" }}
              >
                <ListGroup.Item className="text-start" active>
                  Hello
                </ListGroup.Item>
                <ListGroup.Item className="text-start">Hello</ListGroup.Item>
              </ListGroup>
            </Card>
          </Col>
        </Row>
      </Col>
      <Col md={8} className="text-start">
        <Row className="mb-3">
          <Col className="text-start">
            <h4>Presets of access rights for units</h4>
          </Col>
        </Row>
        <Row className="mb-3">
          <Col className="d-flex justify-content-between">
            <Form.Check // prettier-ignore
              type="switch"
              id="custom-switch"
              label="No access"
              onClick={handleNoAccess}
              checked={noAccess}
            />
            <Form.Check // prettier-ignore
              type="switch"
              id="custom-switch"
              label="Full access"
              onClick={handleFullAccess}
              checked={fullAccess}
            />
            <Form.Check // prettier-ignore
              type="switch"
              id="custom-switch"
              label="Read only"
              onClick={handleReadOnly}
              checked={readOnly}
            />
          </Col>

          <hr className="mt-4" />
        </Row>
        <Row className="mb-3">
          <Col className="">
            <Button variant="danger float-end">Edit Preset</Button>
          </Col>
        </Row>
        <Row className="" style={{ maxHeight: "200px", overflowY: "auto" }}>
          <Col md={6}>
            <h4 className="text-center">Standard access rights</h4>
            <Card>
              <ListGroup variant="flush">
                <ListGroup.Item className="text-start d-flex align-items-center">
                  <Form.Check // prettier-ignore
                    type="checkbox"
                    id="custom-checkbox"
                    className="me-2" // Adds margin to the right of the checkbox
                  />
                  <h5
                    className="mb-0 text-truncate"
                    style={{ maxWidth: "90%" }}
                  >
                    View objects and its basic properties
                  </h5>
                </ListGroup.Item>
              </ListGroup>
            </Card>
          </Col>
          <Col md={6}>
            <h4 className="text-center">Special access rights</h4>
            <Card>
              <ListGroup variant="flush">
                <ListGroup.Item className="text-start d-flex align-items-center">
                  <Form.Check // prettier-ignore
                    type="checkbox"
                    id="custom-checkbox"
                    className="me-2" // Adds margin to the right of the checkbox
                  />
                  <h5
                    className="mb-0 text-truncate"
                    style={{ maxWidth: "90%" }}
                  >
                    View connectivity settings (device type)
                  </h5>
                </ListGroup.Item>
              </ListGroup>
            </Card>
          </Col>
        </Row>
        <Row>
          <Card>
            <Col className="d-flex justify-content-end">
              <Button type="submit" className="m-2 p-2">
                Cancel
              </Button>
              <Button className="m-2 p-2">Ok</Button>
            </Col>
          </Card>
        </Row>
      </Col>
    </Row>
  );
}
