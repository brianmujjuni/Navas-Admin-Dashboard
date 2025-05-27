import { Card, Col, Container, Form, Row } from "react-bootstrap";
import Header from "../../header";
import NavigationBar from "../../navbar";
import SearchSystem from "../../search_system";
import ClientList from "./clientsList";
export default function clients() {
  return (
    <div className="wrapper d-flex flex-column min-vh-100">
      <Header />
      <SearchSystem />
      <NavigationBar />
      <Container fluid className="mt-2">
        <Row md={12} className="justify-content-center">
          <Col md={6}>
          <ClientList/>
          </Col>
          <Col md={6}>
            <Card>
              <Card.Body>
                <Card.Header>
                  <Card.Title className="">Add New Client</Card.Title>
                </Card.Header>

                <Row className="mt-3">
                  <Col>
                    <Form.Group controlId="formDeviceName">
                      <Form.Label>Client Name</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Client Name"
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col>
                    <Form.Group controlId="formDeviceName">
                      <Form.Label>Client Email</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Client Email"
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>
                <Row className="mt-3">
                  <Col>
                    <Form.Group controlId="formDeviceName">
                      <Form.Label>Client Owner</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Client Email"
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>
                <Card.Footer>
                  <button className="btn btn-primary float-end">Save</button>
                </Card.Footer>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
