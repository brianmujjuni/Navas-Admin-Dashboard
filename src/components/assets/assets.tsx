import { Container } from "react-bootstrap";
import Header from "../../header";
import NavigationBar from "../../navbar";
import SearchSystem from "../../search_system";
import React, { useState } from "react";
import { Tab, Nav, Row, Col } from "react-bootstrap";
import {
  FiHome,
  FiUser,
  FiSettings,
  FiBell,
  FiMessageSquare,
} from "react-icons/fi";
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
                <Nav variant="pills" className="flex-column">
                  <Nav.Item className="">
                    <Nav.Link
                      eventKey="home"
                      className="d-flex align-items-center py-3"
                    >
                      <FiHome
                        size={24}
                        className="me-3 rounded bg-light p-2"
                        style={{ width: "48px", height: "48px" }}
                      />
                      <span className="fs-5 fw-medium">Assets Management</span>
                    </Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link
                      eventKey="profile"
                      className="d-flex align-items-center py-3"
                    >
                      <FiUser
                        size={24}
                        className="me-3 rounded bg-light p-2"
                        style={{ width: "48px", height: "48px" }}
                      />
                      <span className="fs-5 fw-medium">SimCard Management</span>
                    </Nav.Link>
                  </Nav.Item>
                </Nav>
              </Col>
              <Col sm={9}>
                <Tab.Content className="p-4 border rounded">
                  <Tab.Pane eventKey="home">
                    <h4>Assets Management</h4>
                    <p className="text-muted">
                      Welcome back! Here's what's happening with your account
                      today.
                    </p>
                    {/* Add dashboard content here */}
                  </Tab.Pane>
                  <Tab.Pane eventKey="profile">
                    <h4>SimCard Management</h4>
                    <p className="text-muted">
                      Manage your personal information and account settings.
                    </p>
                    {/* Add profile content here */}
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
