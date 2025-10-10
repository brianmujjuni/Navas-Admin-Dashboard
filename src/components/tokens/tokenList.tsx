import React, { useEffect } from "react";
import {
  Button,
  Card,
  Col,
  Form,
  InputGroup,
  Row,
  Table,
} from "react-bootstrap";
import { FaExchangeAlt, FaSearch } from "react-icons/fa";
import { getCookie } from "../../services/UserService";
import { fetchClientTokens } from "../../services/tokenService";

const availableTokens = [
  {
    token_hours_left: "0",
    token_hours_used: "0",
    token_name: "lipstar_bikes",
    token_uid: "da61aa0a-d45e-4310-b03a-46e51c0fd61a",
  },
  {
    token_hours_left: "0",
    token_hours_used: "0",
    token_name: "lipstar_bikes",
    token_uid: "da61aa0a-d45e-4310-b03a-46e51c0fd61c",
  },
  {
    token_hours_left: "0",
    token_hours_used: "0",
    token_name: "lipstar_bikes",
    token_uid: "da61aa0a-d45e-4310-b03a-46e51c0fd61b",
  },
];
export default function TokenList() {
  const logedInClientId = getCookie("_stl_ggl_ctc");
  useEffect(() => {
    const fetchUserTokens = async () => {
      try {
        if (logedInClientId) {
          const userTokens = await fetchClientTokens(logedInClientId);
          console.log("User Tokens:", userTokens);
          // Handle user tokens as needed
        }
      } catch (err) {
        console.error("Error fetching user tokens:", err);
      }
    };
    fetchUserTokens();
  }, [logedInClientId]);
  return (
    <Col
      md={6}
      sm={12}
      lg={6}
      className="d-flex flex-column"
      style={{
        height: "calc(100vh - [HEADER_HEIGHT])",
        minHeight: "100px", // Set your minimum height here
      }}
    >
      <Row className="flex-row-1 g-0">
        <Col className="d-flex flex-column h-100">
          <Card className="shadow-sm flex-grow-1 h-100 d-flex flex-column">
            <Card.Body className="p-0 d-flex flex-column overflow-hidden">
              <div className="p-3 border-bottom b-white">
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">Device List</h5>
                  <div className="d-flex align-items-center">
                    <InputGroup className="me-3" style={{ width: "300px" }}>
                      <InputGroup.Text>
                        <FaSearch />
                      </InputGroup.Text>
                      <Form.Control
                        placeholder="Search devices..."
                        aria-label="Search devices"
                        value=""
                        onChange={(e) => {}}
                      />
                    </InputGroup>
                    <Button
                      className="rounded-circle btn btn-soft-primary btn-icon btn-sm me-2"
                      onClick={() => {}}
                    >
                      <FaExchangeAlt className="" size={20} />
                    </Button>
                  </div>
                </div>
              </div>
              <div
                className="flex-grow-1 overflow-auto position-relative"
                style={{ minHeight: "300px" }}
              >
                <Table hover responsive className="mb-0">
                  <thead className="bg-light">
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
