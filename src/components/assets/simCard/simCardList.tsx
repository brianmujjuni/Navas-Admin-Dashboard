import { useEffect, useState } from "react";
import {
  Button,
  Card,
  Col,
  Form,
  InputGroup,
  Row,
  Table,
} from "react-bootstrap";
import { FaBoxOpen, FaMedrt, FaSearch } from "react-icons/fa";
import { deleteSimCard, fetchSimCards } from "../../../services/AssetsService";
import CreateSimCard from "./createSimCard";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
export default function simCardList() {
  const [simCards, setSimCards] = useState<any[]>([]);
  const [isShowModal, setIshowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    const LoadSimCards = async () => {
      try {
        setIsLoading(true);
        // Simulate fetching sim card data
        // Replace with your actual API call
        const response = await fetchSimCards(); // Example API endpoint
        console.log("Sim cards fetched:", response.data);
        setSimCards(response.data);
      } catch (error) {
        console.error("Error fetching sim cards:", error);
      } finally {
        setIsLoading(false);
      }
    };
    LoadSimCards();
  }, []);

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
             if(response){
              toast.success("Sim card deleted successfully");
              setSimCards((prevSimCards) =>
                prevSimCards.filter((simCard) => simCard.simcard_uid !== simCardId)
              );
             }
          }
        });
   
    
  };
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
                    {simCards.map((simCard) => (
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
                            onClick={() => handleDeleteSimCard(simCard.simcard_uid)}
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
              {/* Empty State */}
              {simCards.length === 0 && (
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
