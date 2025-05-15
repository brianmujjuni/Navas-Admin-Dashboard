// import "./assets/dash-assets/css/map.css";
// import "../../assets/dash-assets/map.css"
import SearchSystem from "../../search_system";
import Header from "../../header";
import NavigationBar from "../../navbar";
import GeofenceTable from "./geofence_table";
import Footer from "../../footer";

import { GoogleMapPolygonDrawer } from "./geofenceMap";
import { Card, Col, Container, Row } from "react-bootstrap";

const Geofence = () => {
  const defaultCenter = { lat: 40.7128, lng: -74.006 };
  const defaultZoom = 12;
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
              <Card style={{ height: '100vh', position: 'relative' }}>
                <Card.Body>
                  <GoogleMapPolygonDrawer
                    apiKey="AIzaSyC9YFU43z_0g_v_Qc29ulCWpsRdBUK2XAU"
                    defaultCenter={defaultCenter}
                    defaultZoom={defaultZoom}
                  />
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

export default Geofence;
