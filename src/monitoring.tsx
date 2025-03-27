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
import {
  FaMapMarkerAlt,
  FaQuestionCircle,
  FaCarAlt,
  FaCaravan,
  FaSearch,
  FaArrowAltCircleRight,
  FaSatellite,
  FaNetworkWired,
  FaTachometerAlt,
  FaBatteryThreeQuarters,
  FaSatelliteDish,
  FaClipboardList,
  FaCommentAlt,
  FaImage,
  FaTerminal,
} from "react-icons/fa";
const Monitoring = () => {
  const handleFilterChange = (filterValue: string) => {
    console.log("Filtering by:", filterValue);
    // Implement your filtering logic here
  };
  return (
    <>
      <div className="wrapper d-flex flex-column min-vh-100">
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
                        <div className="d-flex justify-content-center align-items-center p-3">
                          <FaMapMarkerAlt className="fs-18 me-2" />
                          <FaQuestionCircle className="fs-18 me-2" />
                          <FaCarAlt className="fs-18 me-2" />
                          <FaCaravan className="fs-18 me-2" />
                          <FaSearch className="fs-18 me-2" />
                          <FaArrowAltCircleRight className="fs-18 me-2" />
                          <FaSatellite className="fs-18 me-2" />
                          <FaNetworkWired className="fs-18 me-2" />
                          <FaTachometerAlt className="fs-18 me-2" />
                          <FaBatteryThreeQuarters className="fs-18 me-2" />
                          <FaSatelliteDish className="fs-18 me-2" />
                          <FaClipboardList className="fs-18 me-2" />
                          <FaCommentAlt className="fs-18 me-2" />
                          <FaImage className="fs-18 me-2" />
                          <FaTerminal className="fs-18" />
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
