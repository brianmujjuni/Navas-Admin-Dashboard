import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

import SearchSystem from "./search_system";
import NavigationBar from "./navbar";
import "./assets/dash-assets/css/map.css";
import Header from "./header";
import TheMap from "./map";
import Footer from "./footer";
import { Card, ListGroup } from "react-bootstrap";
import FilterInput from "./components/global/FilterInput";

const Monitoring = () => {
  const handleFilterChange = (filterValue: string) => {
    console.log("Filtering by:", filterValue);
    // Implement your filtering logic here
  };
  return (
    <>
      <div className="wrapper">
        <Header />
        <SearchSystem />
        <NavigationBar />

        {/* The left side card */}
        <Container fluid>
          <Row md={12} className="justify-content-center mt-2">
            <Col>
              <Row>
                <Col>
                  <Card>
                    <Card.Body>
                      <Card.Title>
                        <h4>Fleet Monitoring</h4>
                      </Card.Title>
                      <FilterInput onFilterChange={handleFilterChange} />
                      <br />
                      <Card.Text className="mr-3">
                        <div className="d-flex justify-content-left align-items-left">
                          <i className="ti ti-map-pin-question fs-18 me-2"></i>
                          <i className="ti ti-steering-wheel fs-18 me-2"></i>
                          <i className="ti ti-caravan fs-18 me-2"></i>
                          <i className="ti ti-viewfinder fs-18 me-2"></i>
                          <i className="ti ti-circle-arrow-right fs-18 me-2"></i>
                          <i className="ti ti-satellite fs-18 me-2"></i>
                          <i className="ti ti-cloud-network fs-18 me-2"></i>
                          <i className="ti ti-brand-speedtest fs-18 me-2"></i>
                          <i className="ti ti-battery-charging fs-18 me-2"></i>
                          <i className="ti ti-antenna fs-18 me-2"></i>
                          <i className="ti ti-clipboard-list fs-18 me-2"></i>
                          <i className="ti ti-message-2 fs-18 me-2"></i>
                          <i className="ti ti-photo-ai fs-18 me-2"></i>
                          <i className="ti ti-terminal-2 fs-18"></i>
                        </div>
                      </Card.Text>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
              {/* Veichles list */}
              <Col></Col>
              <Row>
                <Col>
                  <Card>
                    <Card.Body>
                      <Card.Title>
                        <h4>Veichles</h4>
                      </Card.Title>
                      <ListGroup>
                        <ListGroup.Item>
                          <div className="d-flex justify-content-between">
                            <div>
                              <i className="ti ti-caravan fs-18 me-2"></i>
                              <span>Vehicle 1</span>
                            </div>
                            <div>
                              <i className="ti ti-map-pin-question fs-18 me-2"></i>
                              <span>Location</span>
                            </div>
                          </div>
                        </ListGroup.Item>
                        <ListGroup.Item>
                          <div className="d-flex justify-content-between">
                            <div>
                              <i className="ti ti-caravan fs-18 me-2"></i>
                              <span>Vehicle 1</span>
                            </div>
                            <div>
                              <i className="ti ti-map-pin-question fs-18 me-2"></i>
                              <span>Location</span>
                            </div>
                          </div>
                        </ListGroup.Item>
                        <ListGroup.Item>
                          <div className="d-flex justify-content-between">
                            <div>
                              <i className="ti ti-caravan fs-18 me-2"></i>
                              <span>Vehicle 1</span>
                            </div>
                            <div>
                              <i className="ti ti-map-pin-question fs-18 me-2"></i>
                              <span>Location</span>
                            </div>
                          </div>
                        </ListGroup.Item>
                        <ListGroup.Item>
                          <div className="d-flex justify-content-between">
                            <div>
                              <i className="ti ti-caravan fs-18 me-2"></i>
                              <span>Vehicle 1</span>
                            </div>
                            <div>
                              <i className="ti ti-map-pin-question fs-18 me-2"></i>
                              <span>Location</span>
                            </div>
                          </div>
                        </ListGroup.Item>
                        <ListGroup.Item>
                          <div className="d-flex justify-content-between">
                            <div>
                              <i className="ti ti-caravan fs-18 me-2"></i>
                              <span>Vehicle 1</span>
                            </div>
                            <div>
                              <i className="ti ti-map-pin-question fs-18 me-2"></i>
                              <span>Location</span>
                            </div>
                          </div>
                        </ListGroup.Item>
                      </ListGroup>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </Col>
            <Col md={8}>
              <Card>
                <Card.Body>
                  <TheMap />
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
        <Footer />
      </div>
    </>
  );
};

export default Monitoring;
