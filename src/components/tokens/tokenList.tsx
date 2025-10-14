import React, { useEffect, useState } from "react";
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
import { getInitials, splitWords } from "../../services/utilities/Utilities";


export default function TokenList() {
  const [searchQuery, setSearchQuery] = useState("");
  const [availableTokens, setAvailableTokens] = useState<any[]>([]);
  const logedInClientId = getCookie("_stl_ggl_ctc");
  useEffect(() => {
    const fetchUserTokens = async () => {
      console.log("Fetching tokens for client ID:", logedInClientId);
      try {
        if (logedInClientId) {
          const userTokens = await fetchClientTokens('70ae5e03-176f-4fe9-949c-cc8e25693a30');
          console.log("User Tokens:", userTokens);
          setAvailableTokens(userTokens || []);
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
                  <h5 className="mb-0">Available Purchased Tokens</h5>
                  <div className="d-flex align-items-center">
                    <InputGroup className="me-3" style={{ width: "300px" }}>
                      <InputGroup.Text>
                        <FaSearch />
                      </InputGroup.Text>
                      <Form.Control
                        placeholder="Search token..."
                        aria-label="Search token"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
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
                      <th className="ps-4 py-3 text-nowrap"></th>
                      <th className="py-3 text-nowrap">Token Name</th>
                      <th className="py-3 text-nowrap">Number Of Tokens</th>
                    </tr>
                  </thead>
                  <tbody>
                    {availableTokens.map((token) => (
                      <tr key={token.token_uid}>
                        <td>
                          <div
                            className="d-inline-flex align-items-center justify-content-center rounded-circle text-white"
                            style={{
                              width: 50,
                              height: 50,
                              background: "#4b98a0",
                            }}
                          >
                            {getInitials(token.token_name)}
                          </div>
                        </td>
                        <td className="align-middle text-nowrap">
                          {splitWords(token.token_name)}
                        </td>
                        <td className="align-middle text-nowrap">5</td>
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
