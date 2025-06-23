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
import CreateAssets from "./createAssets";
import { fecthAssets } from "../../services/AssetsService";
import { set } from "zod";

export default function assetsList() {
  const [isShowModal, setIshowModal] = useState(false);
  const [assets, setAssets] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [isloading, setIsLoading] = useState(true);
  const ITEMS_PER_PAGE = 10;

  const fetchAssets = async () => {
    setIsLoading(true);
    try {
      // Simulate fetching assets data
      const response = await fecthAssets(); // Replace with your actual API endpoint
      if (!response || !response.data) {
        throw new Error("No data received from the API");
      }
      // Assuming response.data is an array of assets
      if (!Array.isArray(response.data)) {
        throw new Error("Invalid data format received from the API");
      }
      setAssets(response.data);
    } catch (error) {
      throw new Error(
        "Error fetching assets: " +
          (error instanceof Error ? error.message : String(error))
      );
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchAssets();
  }, []);

  // Search functionality
  const filterAssets = useMemo(() => {
    return assets.filter((r) =>
      r.device_imei.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [assets, searchQuery]);

  //handle pagination
  const totalPages = Math.ceil(filterAssets.length / ITEMS_PER_PAGE);
  const paginatedUnits = filterAssets.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  if (isloading) {
    return (
      <div className="flex-grow-1 d-flex flex-column justify-content-center align-items-center">
        <div className="spinner-grow text-info" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <h5>Loading Assets...</h5>
      </div>
    );
  }
  return (
    <>
      <Col
        md={12}
        className="d-flex flex-column "
        style={{
          height: "calc(100vh - [HEADER_HEIGHT])",
          minHeight: "100px", // Set your minimum height here
        }}
      >
        <Row className="flex-grow-1 g-0">
          <Col className="d-flex flex-column h-100">
            <Card className="shadow-sm flex-grow-1 h-100 d-flex flex-column ">
              <Card.Body className="p-0 d-flex flex-column overflow-hidden">
                {/* Table Header (optional filter/search bar) */}
                <div className="p-3 border-bottom b-white">
                  <div className="d-flex justify-content-between align-items-center">
                    <h5 className="mb-0">Assets List</h5>
                    <div className="d-flex align-items-center">
                      <InputGroup className="me-3" style={{ width: "300px" }}>
                        <InputGroup.Text>
                          <FaSearch />
                        </InputGroup.Text>
                        <Form.Control
                          placeholder="Search devices..."
                          aria-label="Search devices"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                        />
                      </InputGroup>
                       <Button
                                            className="rounded-circle btn btn-soft-primary btn-icon btn-sm me-2"
                                            onClick={() => fetchAssets()}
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
                        <th className="ps-4 py-3 text-nowrap">Asset Model</th>
                        <th className="ps-4 py-3 text-nowrap">Unit Vendor</th>
                        <th className="pe-4 py-3 text-end">Unit IMEI</th>
                        <th className="pe-4 py-3 text-end">Device Status</th>
                        <th className="pe-4 py-3 text-end">Service Provider</th>
                        <th className="pe-4 py-3 text-end">Date Created</th>
                      </tr>
                    </thead>
                    <tbody>
                      {/* Example data, replace with actual data */}
                      {paginatedUnits.map((asset, index) => (
                        <tr
                          key={index}
                          className="shadow-sm align-middle bg-white rounded-3 p-2"
                        >
                          <td className="ps-4">{asset.device_hardware}</td>
                          <td className="ps-4">{asset.device_vendor}</td>
                          <td className="pe-4 text-end">{asset.device_imei}</td>
                          <td className="pe-4 text-end text-uppercase">
                            {asset.device_status}
                          </td>
                          <td className="pe-4 text-end">
                            {asset.service_provider}
                          </td>
                          <td className="pe-4 text-end">
                            {new Date(asset.date_created).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
                {paginatedUnits.length === 0 && (
                  <div className="flex-grow-1 d-flex flex-column justify-content-center align-items-center">
                    <FaBoxOpen size={48} className="text-muted mb-3" />
                    <h5>No Devices Found</h5>
                    <p className="text-muted mb-4">
                      Add a new device to get started
                    </p>
                  </div>
                )}
                {paginatedUnits.length > 0 && (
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
                          setCurrentPage((prev) =>
                            Math.min(prev + 1, totalPages)
                          )
                        }
                      >
                        Next
                      </Button>
                    </div>
                  </div>
                )}
                {paginatedUnits.length === 0 && (
                  <div className="flex-grow-1 d-flex flex-column justify-content-center align-items-center">
                    <FaBoxOpen size={48} className="text-muted mb-3" />
                    <h5>No Assets Found</h5>
                    <p className="text-muted mb-4">
                      Add a new assets to get started
                    </p>
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Col>
      <CreateAssets
        isModalOpen={isShowModal}
        onClose={() => setIshowModal(false)}
      />
    </>
  );
}
