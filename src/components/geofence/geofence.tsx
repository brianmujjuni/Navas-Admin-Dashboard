// import "./assets/dash-assets/css/map.css";
// import "../../assets/dash-assets/map.css"
import SearchSystem from "../../search_system";
import Header from "../../header";
import NavigationBar from "../../navbar";
import TheMap from "../../map";
import { useState } from "react";
import GeofenceTable from "./geofence_table";
import Footer from "../../footer";
import GeofenceGroup from "./geofence_group";
import { Card, Col, Container, Row } from "react-bootstrap";

const Geofence = () => {
  return (
    <>
      <div className="wrapper d-flex flex-column min-vh-100">
        <Header />
        <SearchSystem />
        <NavigationBar />
        <Container fluid>
          <Row md={12} className="justify-content-center mt-2">
            <Col md={4}>
              <Card>
                <Card.Body>
                  {/* <GeofenceGroup /> */}
                  <GeofenceTable />
                </Card.Body>
              </Card>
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
        <Footer/>
      </div>
    </>
  );
};

export default Geofence;
