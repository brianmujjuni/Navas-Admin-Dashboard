import React, { useEffect, useMemo, useState } from "react";
import {
  Button,
  Card,
  Col,
  Form,
  InputGroup,
  Row,
  Table,
  Pagination,
} from "react-bootstrap";
import { FaBoxOpen, FaExchangeAlt, FaSearch } from "react-icons/fa";
import { getCookie } from "../../services/UserService";
import { fetchClientTokens } from "../../services/tokenService";
import { getInitials, splitWords } from "../../services/utilities/Utilities";

export default function TokenList() {
  const [searchQuery, setSearchQuery] = useState("");
  const [availableTokens, setAvailableTokens] = useState([]);
  const [error, setError] = useState(null);
  const logedInClientId = getCookie("_stl_ggl_ctc");
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const ITEMS_PER_PAGE = 10;

  useEffect(() => {
    const fetchUserTokens = async () => {
      setIsLoading(true);
      setError(null);
      try {
        if (logedInClientId) {
          const userTokens = await fetchClientTokens(logedInClientId);
          setAvailableTokens(userTokens || []);
        }
      } catch (err) {
        console.error("Error fetching user tokens:", err);
        setError("Failed to load tokens. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchUserTokens();
  }, [logedInClientId]);

  // Filter tokens based on search query
  const filteredTokens = useMemo(() => {
    return availableTokens.filter((token) =>
      token.token_name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [availableTokens, searchQuery]);

  // Handle pagination
  const totalPages = Math.ceil(filteredTokens.length / ITEMS_PER_PAGE);
  const paginatedTokens = filteredTokens.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Handle page change
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Generate pagination items
  const paginationItems = [];
  for (let number = 1; number <= totalPages; number++) {
    paginationItems.push(
      <Pagination.Item
        key={number}
        active={number === currentPage}
        onClick={() => handlePageChange(number)}
      >
        {number}
      </Pagination.Item>
    );
  }

  return (
    <Col
      md={6}
      sm={12}
      lg={6}
      className="d-flex flex-column"
      style={{
        height: "calc(100vh - 80px)", // Adjust header height as needed
        minHeight: "400px",
      }}
    >
      <Row className="flex-grow-1 g-0">
        <Col className="d-flex flex-column h-100">
          <Card className="shadow-sm flex-grow-1 h-100 d-flex flex-column">
            <Card.Body className="p-0 d-flex flex-column overflow-hidden">
              <div className="p-3 border-bottom bg-light">
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">Available Purchased Tokens</h5>
                  <div className="d-flex align-items-center gap-2">
                    <InputGroup style={{ maxWidth: "300px" }}>
                      <InputGroup.Text>
                        <FaSearch aria-hidden="true" />
                      </InputGroup.Text>
                      <Form.Control
                        placeholder="Search tokens..."
                        aria-label="Search tokens"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        disabled={isLoading}
                      />
                    </InputGroup>
                    <Button
                      variant="outline-primary"
                      className="rounded-circle btn-icon btn-sm"
                      title="Refresh tokens"
                      onClick={() => {
                        setCurrentPage(1);
                        setSearchQuery("");
                        // Add refresh logic here if needed
                      }}
                      disabled={isLoading}
                    >
                      <FaExchangeAlt size={20} aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </div>

              {error && (
                <div className="alert alert-danger m-3" role="alert">
                  {error}
                </div>
              )}

              <div
                className="flex-grow-1 overflow-auto position-relative"
                style={{ minHeight: "300px" }}
              >
                <Table hover responsive className="mb-0" aria-label="Tokens table">
                  <thead className="bg-light">
                    <tr>
                      <th scope="col" className="ps-4 py-3 text-nowrap">
                        Icon
                      </th>
                      <th scope="col" className="py-3 text-nowrap">
                        Token Name
                      </th>
                      <th scope="col" className="py-3 text-nowrap">
                        Number of Tokens
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {isLoading ? (
                      <tr>
                        <td colSpan={3} className="text-center py-5">
                          <div className="d-flex justify-content-center align-items-center gap-2">
                            <div
                              className="spinner-grow text-info"
                              role="status"
                            >
                              <span className="visually-hidden">Loading...</span>
                            </div>
                            <span>Loading Tokens...</span>
                          </div>
                        </td>
                      </tr>
                    ) : paginatedTokens.length === 0 ? (
                      <tr>
                        <td colSpan={3} className="text-center py-5">
                          <div className="d-flex flex-column justify-content-center align-items-center">
                            <FaBoxOpen
                              size={48}
                              className="text-muted mb-3"
                              aria-hidden="true"
                            />
                            <h5>No Tokens Found</h5>
                            <p className="text-muted mb-0">
                              Try adjusting your search or purchase new tokens
                            </p>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      paginatedTokens.map((token) => (
                        <tr key={token.token_uid}>
                          <td className="ps-4 py-3">
                            <div
                              className="d-inline-flex align-items-center justify-content-center rounded-circle text-white"
                              style={{
                                width: 40,
                                height: 40,
                                background: "#4b98a0",
                                fontSize: "14px",
                                fontWeight: "500",
                              }}
                            >
                              {getInitials(token.token_name)}
                            </div>
                          </td>
                          <td className="align-middle text-nowrap">
                            {splitWords(token.token_name)}
                          </td>
                          <td className="align-middle text-nowrap">
                            {token.token_count || 0}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </Table>
              </div>

              {totalPages > 1 && (
                <div className="p-3 border-top bg-light">
                  <Pagination className="mb-0 justify-content-center">
                    <Pagination.Prev
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                    />
                    {paginationItems}
                    <Pagination.Next
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                    />
                  </Pagination>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Col>
  );
}