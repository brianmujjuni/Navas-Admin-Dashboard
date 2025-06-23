import { useEffect, useMemo, useState } from "react";
import {
  Button,
  Card,
  Col,
  Form,
  InputGroup,
  Row,
  Table,
} from "react-bootstrap";
import { FaBoxOpen, FaExchangeAlt, FaMedrt, FaSearch } from "react-icons/fa";
import { deleteSimCard, fetchSimCards } from "../../../services/AssetsService";
import CreateSimCard from "./createSimCard";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
export default function simCardList() {
  const [simCards, setSimCards] = useState<any[]>([]);
  const [isShowModal, setIshowModal] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [isloading, setIsLoading] = useState(true);
  const ITEMS_PER_PAGE = 10;
  // Move LoadSimCards to component scope
  const LoadSimCards = async () => {
    try {
      setIsLoading(true);
      // Simulate fetching sim card data
      // Replace with your actual API call
      const response = await fetchSimCards(); // Example API endpoint
      if (!response || !response.data) {
        throw new Error("No data received from the API");
      }
      // Assuming response.data is an array of sim cards
      if (!Array.isArray(response.data)) {
        throw new Error("Invalid data format received from the API");
      }
      setSimCards(response.data);
    } catch (error) {
      toast.error(
        "Error fetching sim cards: " +
          (error instanceof Error ? error.message : String(error))
      );

      // Optionally, you can set simCards to an empty array or handle it as needed
      setSimCards([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    LoadSimCards();
  }, []);
  // Search functionality
  const filterCards = useMemo(() => {
    return simCards.filter((r) =>
      r.simcard_number.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [simCards, searchQuery]);

  //handle pagination
  const totalPages = Math.ceil(filterCards.length / ITEMS_PER_PAGE);
  const paginatedSimcards = filterCards.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );
  // const handleCreateSimCard = (newSimCard: any) => {
  //   setSimCards((prevSimCards) => [...prevSimCards, newSimCard]);
  // };
  const handleDeleteSimCard = async (simCardId: string) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#fcba03",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes",
    }).then(async (result) => {
      if (result.isConfirmed) {
        const response = await deleteSimCard(simCardId);
        if (response) {
          toast.success("Sim card deleted successfully");
          setSimCards((prevSimCards) =>
            prevSimCards.filter((simCard) => simCard.simcard_uid !== simCardId)
          );
        }
      }
    });
  };

  if (isloading) {
    return (
      <div className="flex-grow-1 d-flex flex-column justify-content-center align-items-center">
        <div className="spinner-grow text-info" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <h5>Loading Simcards...</h5>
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
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </InputGroup>
                    <Button
                      className="rounded-circle btn btn-soft-primary btn-icon btn-sm me-2"
                      onClick={() => LoadSimCards()}
                    >
                      <FaExchangeAlt className="" size={20} />
                    </Button>
                    <Button
                      className="rounded-circle btn btn-soft-primary btn-icon btn-sm me-2"
                      onClick={() => setIshowModal(true)}
                    >
                      <FaMedrt className="" size={20} />
                    </Button>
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
                      <th className="ps-4 py-3 text-nowrap">SimCard Number</th>
                      <th className="py-3 text-nowrap">Telecom</th>
                      <th className="py-3 text-nowrap">SimCard Status</th>

                      <th className="py-3 text-nowrap">Date Created</th>

                      <th className="pe-4 py-3 text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedSimcards.map((simCard) => (
                      <tr key={simCard.id} className="">
                        <td className="ps-4">{simCard.simcard_number}</td>
                        <td>{simCard.telecom}</td>
                        <td>{simCard.simcard_status}</td>

                        <td>
                          {new Date(simCard.date_created).toLocaleDateString()}
                        </td>
                        <td className="pe-4 text-end">
                          {/* Add action buttons here */}
                          {/* <button className="btn btn-primary btn-sm">
                            Edit
                          </button> */}
                          <button
                            onClick={() =>
                              handleDeleteSimCard(simCard.simcard_uid)
                            }
                            className="btn btn-soft-danger btn-icon btn-sm rounded-circle"
                            title="Delete"
                          >
                            <i className="ti ti-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
              {paginatedSimcards.length > 0 && (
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
              {/* Empty State */}
              {paginatedSimcards.length === 0 && (
                <div className="flex-grow-1 d-flex flex-column justify-content-center align-items-center">
                  <FaBoxOpen size={48} className="text-muted mb-3" />
                  <h5>No Simcards Found</h5>
                  <p className="text-muted mb-4">
                    Add a new simcard to get started
                  </p>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
      <CreateSimCard
        isModalOpen={isShowModal}
        onClose={() => setIshowModal(false)}
      />
    </Col>
  );
}
