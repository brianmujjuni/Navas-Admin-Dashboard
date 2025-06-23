import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Button,
  Card,
  Col,
  Form,
  InputGroup,
  Row,
  Table,
} from "react-bootstrap";
import { FaBoxOpen, FaSearch } from "react-icons/fa";
import { getClients } from "../../services/ClientsService";

export default function clientsList() {
  const [clients, setClients] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const ITEMS_PER_PAGE = 10;

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const response = await getClients();
        if (response) {
          setClients(response.data);
        }
      } catch (error) {
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  // Search functionality
  const filterClients = useMemo(() => {
    return clients.filter((r) =>
      r.client_name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [clients, searchQuery]);

  //handle pagination
  const totalPages = Math.ceil(filterClients.length / ITEMS_PER_PAGE);
  const paginatedClients = filterClients.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );
    if (isLoading) {
    return (
      <div className="flex-grow-1 d-flex flex-column justify-content-center align-items-center">
        <div className="spinner-grow text-info" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <h5>Loading Clients...</h5>
      </div>
    );
  }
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
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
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
                <Table
                  hover
                  responsive
                  bordered
                  className="mb-0 table-rounded shadow-sm"
                >
                  <thead className="bg-light sticky-top border-bottom shadow-sm">
                    <tr>
                      <th className="ps-4 py-3 text-nowrap text-dark">
                        Client Name
                      </th>
                      <th className="py-3 text-nowrap text-dark">
                        Client Email
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedClients.length > 0 &&
                      paginatedClients.map((client) => (
                        <tr key={client.client_uid} className="align-center">
                          <td className="ps-4 fw-semibold">
                            {client.client_name}
                          </td>
                          <td
                            className="text-truncate"
                            style={{ maxWidth: "300px" }}
                          >
                            <a
                              href={`mailto:${client.client_email}`}
                              className="text-decoration-none text-primary"
                              title={client.client_email}
                            >
                              {client.client_email}
                            </a>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </Table>
              </div>
               {paginatedClients.length === 0 && (
                <div className="flex-grow-1 d-flex flex-column justify-content-center align-items-center">
                  <FaBoxOpen size={48} className="text-muted mb-3" />
                  <h5>No Clients Found</h5>
                  <p className="text-muted mb-4">
                    Add a new client to get started
                  </p>
                </div>
              )}
              {paginatedClients.length > 0 && (
                <div className="d-flex justify-content-between align-items-center m-3 shadow-sm p-2 bg-light">
                  <span>
                    Page {currentPage} of {totalPages}
                  </span>
                  <div>
                    <Button
                      variant="primary"
                      size="sm"
                      disabled={currentPage === 1}
                      onClick={() =>
                        setCurrentPage((prev) => Math.max(prev - 1, 1))
                      }
                    >
                      Previous
                    </Button>{" "}
                    <Button
                      variant="primary"
                      size="sm"
                      disabled={currentPage === totalPages}
                      onClick={() =>
                        setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                      }
                    >
                      Next
                    </Button>
                  </div>
                </div>
              )}
             
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Col>
  );
}
