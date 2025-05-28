import { Card, Col, Form, InputGroup, Row, Table } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";

export default function simCardList() {
  return (
    <Col
      md={12}
      className="d-flex flex-column"
      style={{
        height: "calc(100vh - [HEADER_HEIGHT])",
        minHeight: "100px", // Set your minimum height here
      }}
    >
      <Row className="lex-grow-1 g-0">
        <Col className="d-flex flex-column h-100">
          <Card className="shadow-sm flex-grow-1 h-100 d-flex flex-column">
            <Card.Body className="p-0 d-flex flex-column overflow-hidden">
              {/* Table Header (optional filter/search bar) */}
              <div className="p-3 border-bottom b-white">
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">Simcard List</h5>
                  <div className="d-flex align-items-center">
                    <InputGroup className="me-3" style={{ width: "300px" }}>
                      <InputGroup.Text>
                        <FaSearch />
                      </InputGroup.Text>
                      <Form.Control
                        placeholder="Search simcard..."
                        aria-label="Search simcard"
                      />
                    </InputGroup>
                  </div>
                </div>
              </div>
              {/* Scrollable Table Container */}
                <div
                  className="flex-grow-1 overflow-auto position-relative"
                  style={{ minHeight: "300px" }} // Minimum height for table area
                >
                  <Table hover className="mb-0">
                    <thead className="bg-light sticky-top">
                      <tr>
                        <th className="ps-4 py-3 text-nowrap">Unit Name</th>
                        <th className="py-3 text-nowrap">IMEI</th>
                        <th className="py-3 text-nowrap">Client Name</th>
                        <th className="py-3 text-nowrap">Hardware</th>
                        <th className="py-3 text-nowrap">Sim Card</th>
                        <th className="py-3 text-nowrap">Device Status</th>
                        <th className="pe-4 py-3 text-end">Actions</th>
                      </tr>
                    </thead>
                  </Table>
                </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Col>
  );
}
