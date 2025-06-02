import SearchSystem from "./search_system";
import NavigationBar from "./navbar";
import "./assets/dash-assets/css/map.css";
import Header from "./header";
import TheMap from "./map";
import Footer from "./footer";
import { Card, CardBody, Col, Container, Row } from "react-bootstrap";

const DefaultUnitChoice = "";

const Tracks = () => {
  return (
    <>
      <Col md={12} as={"div"} className="wrapper d-flex flex-column min-vh-100">
        <Header />
        <SearchSystem />
        <NavigationBar />
        <Container fluid>
          <Row md={12} className="justify-content-center mt-2">
            <Col md={4}>
              <Row>
                <Col>
                  <Card>
                    <CardBody>
                     
                      <Row  className="mb-3">
                        <Col md={3}>
                          <h5>
                            <b>Client</b>
                          </h5>
                        </Col>
                        <Col md={8}>
                          <select className="form-select">
                            <option value={DefaultUnitChoice}>
                              Choose Client
                            </option>
                          </select>
                        </Col>
                      </Row>
                      <Row className="mb-3">
                        <Col md={3}>
                          <h5>
                            <b>Unit</b>
                          </h5>
                        </Col>
                        <Col md={8}>
                          <select className="form-select">
                            <option value={DefaultUnitChoice}>
                              Choose Unit
                            </option>
                          </select>
                        </Col>
                      </Row>
                      <Row className="mb-3">
                        <Col md={3}>
                          <h5>
                            <b>Start Date</b>
                          </h5>
                        </Col>
                        <Col md={8}>
                          <input
                            type="date"
                            className="form-control"
                            placeholder="YYYY-MM-DD"
                            required
                          />
                        </Col>
                      </Row>
                      <Row className="mb-3">
                        <Col md={3}>
                          <h5>
                            <b>End Date</b>
                          </h5>
                        </Col>
                        <Col md={8}>
                          <input
                            type="date"
                            className="form-control"
                            placeholder="YYYY-MM-DD"
                            required
                          />
                        </Col>
                      </Row>
                      <Row>
                        <Col md={3}></Col>
                        <Col md={8}>
                          <button
                            type="submit"
                            className="btn btn-primary"
                            style={{ float: "right" }}
                          >
                            Show Track
                          </button>
                        </Col>
                      </Row>
                      <br />

                    </CardBody>
                  </Card>
                </Col>
              </Row>
            </Col>
            <Col md={8} className="min-vh-100">
              <Card className="">
                <Card.Body>
                  <TheMap />
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
        <Footer />
      </Col>
      

    

    </>
  );
};

export default Tracks;
