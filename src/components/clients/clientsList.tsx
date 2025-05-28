import { useCallback, useEffect, useState } from "react";
import { Card, Col, Form, InputGroup, Row, Table } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";
import { getClients } from "../../services/ClientsService";

export default function clientsList() {
  const [clients, setClients] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const response = await getClients();
        if (response) {
          console.log("woooooo", response.data);
          setClients(response.data);
        }
      } catch (error) {
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);
  return (
    <Col
      md={12}
      className="d-flex flex-column"
      style={{
        height: "calc(100vh - [HEADER_HEIGHT])",
        minHeight: "100px", // Set your minimum height here
      }}
    >
      <Row className="flex-grow-1 g-0">
        <Col className="d-flex flex-column h-100">
          <Card className="shadow-sm flex-grow-1 h-100 d-flex flex-column">
            <Card.Body className="p-0 d-flex flex-column overflow-hidden">
              <div className="p-3 border-bottom b-white">
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">Clients List</h5>
                  <div className="d-flex align-items-center">
                    <InputGroup className="me-3" style={{ width: "300px" }}>
                      <InputGroup.Text>
                        <FaSearch />
                      </InputGroup.Text>
                      <Form.Control
                        placeholder="Clients clients..."
                        aria-label="Search clients"
                      />
                    </InputGroup>
                  </div>
                </div>
              </div>
              {/* Scrollable Table Container */}
              <div
                className="flex-grow-1 overflow-auto position-relative"
                style={{ minHeight: "300px" }}
              >
                <Table hover className="mb-0">
                  <thead className="bg-light sticky-top">
                    <tr>
                      <th className="ps-4 py-3 text-nowrap">Client Name</th>
                      <th className="py-3 text-nowrap">Client Email</th>
                    </tr>
                  </thead>
                  <tbody>
                    {clients.map((client) => (
                      <tr key={client.client_uid} className="align-middle">
                        <td>{client.client_name}</td>
                        <td>{client.client_email}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Col>
  );
}
