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
  const vehicles = [
    { id: 1, name: "Vehicle 1", location: "Location 1" },
    { id: 2, name: "Vehicle 2", location: "Location 2" },
    { id: 3, name: "Vehicle 3", location: "Location 3" },
    { id: 4, name: "Vehicle 4", location: "Location 4" },
    { id: 5, name: "Vehicle 5", location: "Location 5" },
    { id: 5, name: "Vehicle 5", location: "Location 5" },
    { id: 5, name: "Vehicle 5", location: "Location 5" },
    { id: 5, name: "Vehicle 5", location: "Location 5" },
    { id: 5, name: "Vehicle 5", location: "Location 5" },
    { id: 5, name: "Vehicle 5", location: "Location 5" },
    { id: 5, name: "Vehicle 5", location: "Location 5" },
    { id: 5, name: "Vehicle 5", location: "Location 5" },
    { id: 5, name: "Vehicle 5", location: "Location 5" },
    { id: 5, name: "Vehicle 5", location: "Location 5" },
    { id: 5, name: "Vehicle 5", location: "Location 5" },
  ];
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
                  <Card className="h-100">
                    <Card.Body className="d-flex flex-column h-100 p-0">
                      <Card.Title className="p-3">
                        <h4 className="mb-0">Vehicles</h4>
                      </Card.Title>

                      <div
                        className="flex-grow-1"
                        style={{ maxHeight: "400px", overflowY: "auto" }}
                      >
                        <ListGroup className="h-100 overflow-auto">
                          {vehicles.map((vehicle) => (
                            <ListGroup.Item
                              key={vehicle.id}
                              className="border-0 border-bottom rounded-0 px-3 py-2"
                            >
                              <div className="d-flex justify-content-between align-items-center">
                                <div className="d-flex align-items-center">
                                  <FaCaravan className="fs-18 me-2" />
                                  <span>{vehicle.name}</span>
                                </div>
                                <div className="d-flex align-items-center">
                                  <div className="d-flex align-items-center">
                                    <FaMapMarkerAlt className="fs-18 me-1" />
                                    <FaQuestionCircle className="fs-18 me-2" />
                                  </div>
                                  <span>{vehicle.location}</span>
                                </div>
                              </div>
                            </ListGroup.Item>
                          ))}
                        </ListGroup>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </Col>
            <Col md={8} className="h-100">
              <Card className="">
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
