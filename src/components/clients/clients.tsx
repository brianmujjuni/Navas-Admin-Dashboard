import { Card, Col, Container, Form, Row } from "react-bootstrap";
import Header from "../../header";
import NavigationBar from "../../navbar";
import SearchSystem from "../../search_system";
import ClientList from "./clientsList";
import CreateClient from "./createClient";

export default function clients() {
  
  return (
    <div className="wrapper d-flex flex-column min-vh-100">
      <Header />
      <SearchSystem />
      <NavigationBar />
      <Container fluid className="mt-2">
        <Row md={12} className="justify-content-center">
          <Col md={6}>
            <ClientList />
          </Col>
          <Col md={6}>
            <CreateClient />
          </Col>
        </Row>
      </Container>
    </div>
  );
}
