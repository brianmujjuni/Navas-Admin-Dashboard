import { Container } from "react-bootstrap";
import Header from "../../header";
import NavigationBar from "../../navbar";
import SearchSystem from "../../search_system";
import { useState } from "react";
import { Tab, Nav, Row, Col } from "react-bootstrap";
import SimCardList from "./simCard/simCardList";
import AssetList from "./assetsList";
import { FaRss, FaSpaceShuttle } from "react-icons/fa";
export default function assets() {
  const [activeKey, setActiveKey] = useState("home");

  return (
    <div className="wrapper d-flex flex-column min-vh-100">
      <Header />
      <SearchSystem />
      <NavigationBar />
      <Container fluid>
        <div className="modern-tabs-container p-4">
          <Tab.Container
            activeKey={activeKey}
            onSelect={(k) => {
              if (typeof k === "string") setActiveKey(k);
            }}
          >
            <Row>
              <Col sm={3}>
                <Nav variant="pills" className="flex-column ">
                  <Nav.Item  className="rounded-3 shadow-sm mt-2" style={{backgroundColor: "#87CEEB"}}>
                    <Nav.Link
                      eventKey="home"
                      className="d-flex align-items-center py-3"
                    >
                      <FaSpaceShuttle
                        size={24}
                        className="me-3 fs-18 rounded bg-light p-2"
                        style={{ width: "48px", height: "48px" }}
                      />
                      <span className="fs-5 fw-medium">Assets Management</span>
                    </Nav.Link>
                  </Nav.Item>
                  <Nav.Item className="rounded-3 shadow-sm mt-2" style={{backgroundColor: "#87CEEB"}}>
                    <Nav.Link
                      eventKey="profile"
                      className="d-flex align-items-center py-3"
                    >
                      <FaRss
                        size={24}
                        className="me-3 fs-18 rounded bg-light p-2"
                        style={{ width: "48px", height: "48px" }}
                      />
                      <span className="fs-5 fw-medium">SimCard Management</span>
                    </Nav.Link>
                  </Nav.Item>
                </Nav>
              </Col>
              <Col sm={9}>
                <Tab.Content className="p-4  ">
                  <Tab.Pane eventKey="home">
                    <AssetList />
                    {/* Add dashboard content here */}
                  </Tab.Pane>
                  <Tab.Pane eventKey="profile">
                    <SimCardList />
                  </Tab.Pane>
                </Tab.Content>
              </Col>
            </Row>
          </Tab.Container>
        </div>
      </Container>
    </div>
  );
}
