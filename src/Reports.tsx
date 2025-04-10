import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import SearchSystem from "./search_system";
import NavigationBar from "./navbar";
import Header from "./header";
import PreviousReportsLog from "./Previous_Reports_Log";
import Footer from "./footer";
import SearchableMultiSelect from "./components/global/SearchableFilter";
import { useEffect, useState } from "react";
import { getClients } from "./services/ReportsService";
import { toast } from "react-toastify";
const DefaultUnitChoice = "";
const PdfFormart = "pdf";
const ExcellFormart = "excel";

const Reports = () => {
  const [selectedClients, setselectedClients] = useState<string[]>([]);
  const [client, setClient] = useState([]);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const response = await getClients();
        if (response) {
          // console.log(response);
          // Assuming response.data is an array of client objects
          const data = response.map((client: any) => ({
            value: client.client_uid,
            label: client.client_name,
          }));
          // Set the options for the SearchableMultiSelect component
          setClient(data);
        }
      } catch (error) {
        toast(`Error fetching clients: ${error}`, {
          type: "error",
          position: "top-right",
          autoClose: 2000,
        });
      }
    };
    fetchClients();
  }, []);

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
                      <Col md={12}>
                        <Form.Group className="mb-3">
                          <SearchableMultiSelect
                            options={client}
                            selectedValues={selectedClients}
                            onChange={setselectedClients}
                            placeholder="Select Clients..."
                            searchPlaceholder="Select Clients..."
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
