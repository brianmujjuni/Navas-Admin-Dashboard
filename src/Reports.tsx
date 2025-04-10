import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import SearchSystem from "./search_system";
import NavigationBar from "./navbar";
import Header from "./header";
import PreviousReportsLog from "./Previous_Reports_Log";
import Footer from "./footer";
import SearchableMultiSelect from "./components/global/SearchableFilter";
import { useState } from "react";
const DefaultUnitChoice = "";
const PdfFormart = "pdf";
const ExcellFormart = "excel";

const Reports = () => {
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const options = [
    { value: "apple", label: "Apple" },
    { value: "banana", label: "Banana" },
    { value: "orange", label: "Orange" },
    { value: "grape", label: "Grape" },
    { value: "melon", label: "Melon" },
    { value: "pear", label: "Pear" },
    { value: "peach", label: "Peach" },
  ];
  return (
    <>
      <div className="wrapper">
        <Header />
        <SearchSystem />
        <NavigationBar />

        <Container className="page-content">
          <div className="page-container">
            <br />
            <Row>
              <Col md={4}>
                <Card>
                  <Card.Body>
                    <Row className="mb-3">
                      <Col md={5}>
                        <h5>
                          <b>Report Type</b>
                        </h5>
                      </Col>
                      <Col md={7}>
                        <Form.Group className="mb-3">
                          <Form.Label>Select Fruits</Form.Label>
                          <SearchableMultiSelect
                            options={options}
                            selectedValues={selectedOptions}
                            onChange={setSelectedOptions}
                            placeholder="Select fruits..."
                            searchPlaceholder="Search fruits..."
                          />
                        </Form.Group>

                        {/* <div className="mt-3">
                          <strong>Selected values:</strong>
                          <pre>{JSON.stringify(selectedOptions, null, 2)}</pre>
                        </div> */}
                      </Col>
                    </Row>
                    <Row>
                      <Col md={5}>
                        <h5>
                          <b>Client</b>
                        </h5>
                      </Col>
                      <Col md={7}>
                        <Form.Select>
                          <option value={DefaultUnitChoice}>
                            Choose Client
                          </option>
                        </Form.Select>
                      </Col>
                    </Row>
                    <br />
                    <Row>
                      <Col md={5}>
                        <h5>
                          <b>Units</b>
                        </h5>
                      </Col>
                      <Col md={7}>
                        <Form.Select>
                          <option value={DefaultUnitChoice}>Choose Unit</option>
                        </Form.Select>
                      </Col>
                    </Row>
                    <br />
                    <Row>
                      <Col md={5}>
                        <h5>
                          <b>Export Format</b>
                        </h5>
                      </Col>
                      <Col md={7}>
                        <Form.Select>
                          <option value={DefaultUnitChoice}>
                            Choose Format
                          </option>
                          <option value={PdfFormart}>PDF Format</option>
                          <option value={ExcellFormart}>Excell Format</option>
                        </Form.Select>
                      </Col>
                    </Row>
                    <br />
                    <Row>
                      <Col md={5}>
                        <h5>
                          <b>Start Date</b>
                        </h5>
                      </Col>
                      <Col md={7}>
                        <Form.Control
                          type="date"
                          placeholder="YYYY-MM-DD"
                          required
                        />
                      </Col>
                    </Row>
                    <br />
                    <Row>
                      <Col md={5}>
                        <h5>
                          <b>End Date</b>
                        </h5>
                      </Col>
                      <Col md={7}>
                        <Form.Control
                          type="date"
                          placeholder="YYYY-MM-DD"
                          required
                        />
                      </Col>
                    </Row>
                    <br />

                    <Button
                      variant="primary"
                      type="submit"
                      style={{ float: "right" }}
                    >
                      Generate Report
                    </Button>
                    <br />
                  </Card.Body>
                </Card>
              </Col>

              <Col md={8}>
                <Card>
                  <Card.Body>
                    <PreviousReportsLog />
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </div>

          <Footer />
        </Container>
      </div>
    </>
  );
};

export default Reports;
