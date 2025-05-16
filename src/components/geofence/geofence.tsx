// import "./assets/dash-assets/css/map.css";
// import "../../assets/dash-assets/map.css"
import SearchSystem from "../../search_system";
import Header from "../../header";
import NavigationBar from "../../navbar";
import GeofenceTable from "./geofence_table";
import Footer from "../../footer";

import { GoogleMapPolygonDrawer } from "./geofenceMap";
import { Card, Col, Container, Row } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import { useCallback, useState } from "react";
import { set } from "zod";

const Geofence = () => {
  const defaultCenter = { lat: 0.3152, lng: 32.5816 };
  const defaultZoom = 12;
  const [geofenceName, setGeofenceName] = useState("");
  const [geofenceDescription, setGeofenceDescription] = useState("");
  const [geofences, setGeofences] = useState<any[]>([]);

  const handleSave = useCallback((polygons: any[]) => {
    console.log("Saved polygons:", polygons);
    setGeofences(polygons);
  }, []);
  return (
    <>
      <div className="wrapper d-flex flex-column min-vh-100">
        <Header />
        <SearchSystem />
        <NavigationBar />
        <Container fluid>
          <Row md={12} className="justify-content-center mt-2">
            {/* <Col md={4}>
              <Card>
                <Card.Body>
                  
                  <GeofenceTable />
                </Card.Body>
              </Card>
            </Col> */}
            <Col md={4}>
              <Card>
                <Card.Body>
                  <Row className="mb-3">
                    <Form onSubmit={(e) => e.preventDefault()}>
                      <div className="mb-3">
                        <label htmlFor="geofenceName" className="form-label">
                          Geofence Name
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="geofenceName"
                          placeholder="Enter Geofence Name"
                          value={geofenceName}
                          onChange={(e) => setGeofenceName(e.target.value)}
                        />
                      </div>
                      <div className="mb-3">
                        <label
                          htmlFor="geofenceDescription"
                          className="form-label"
                        >
                          Description
                        </label>
                        <textarea
                          className="form-control"
                          id="geofenceDescription"
                          rows={3}
                          placeholder="Enter Description"
                          onChange={(e) =>
                            setGeofenceDescription(e.target.value)
                          }
                          value={geofenceDescription}
                        ></textarea>
                      </div>
                    </Form>
                  </Row>
                </Card.Body>
              </Card>
            </Col>

            <Col md={8}>
              <Card style={{ height: "100vh", position: "relative" }}>
                <Card.Body>
                  <GoogleMapPolygonDrawer
                    apiKey="AIzaSyC9YFU43z_0g_v_Qc29ulCWpsRdBUK2XAU"
                    defaultCenter={defaultCenter}
                    defaultZoom={defaultZoom}
                    onPolygonsChange={handleSave}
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
