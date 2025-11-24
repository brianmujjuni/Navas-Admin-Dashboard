import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  Table,
  Spinner,
  Badge,
  InputGroup,
  Pagination,
} from "react-bootstrap";
import SearchSystem from "./search_system";
import NavigationBar from "./navbar";
import Header from "./header";
import Footer from "./footer";
import SearchableMultiSelect from "./components/global/SearchableFilter";
import { useEffect, useState, useMemo } from "react";
import {
  getClients,
  getDevicesByClient,
  getDevicesReports,
  getUserDownloadableReports,
  getUserDownloadableReportsByType,
} from "./services/ReportsService";
import { toast } from "react-toastify";
import ExportModal from "./components/global/ExportModal";
import { FaFilePdf, FaExchangeAlt, FaSearch } from "react-icons/fa";
import { getCookie } from "./services/UserService";

const DefaultUnitChoice = "";
const PdfFormat = "pdf";
const ExcelFormat = "excel";
const ITEMS_PER_PAGE = 10;

const userPreviledge = getCookie("_stl_ggl_lvx");

const Reports = () => {
  const [selectedClients, setselectedClients] = useState<string[]>([]);
  const [selectedReports, setselectedReports] = useState<string[]>([]);
  const [units, setUnits] = useState<{ value: string; label: string }[]>([]);
  const [selectedUnits, setselectedUnits] = useState<string[]>([]);
  const [startDate, setStartDate] = useState<string | null>(null);
  const [endDate, setEndDate] = useState<string | null>(null);
  const [client, setClient] = useState<{ value: string; label: string }[]>([]);
  const [exportType, setExportType] = useState<string | null>(null);
  const [isFetching, setIsFetching] = useState(false);
  const [fileUrl, setFileUrl] = useState("");
  const [isDisableInput, setIsDisableInput] = useState(false);
  type DownloadableReport = {
    report_id: string;
    report_type: string;
    file_datestamp: string;
    file_progress: string;
    file_link: string;
  };

  const [downloadableReports, setDownloadableReports] = useState<
    DownloadableReport[]
  >([]);
  const [modalShow, setModalShow] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const reportOptions = [
    { value: "overspeeding", label: "Overspeeding Report" },
    { value: "trips", label: "Trips Report" },
    { value: "IDILING", label: "Idiling Report" },
    { value: "PARKING", label: "Parking Report" },
    { value: "IGNITION_ON", label: "Device Ignition Report" },
    { value: "night_driving", label: "Night Driving Report" },
    { value: "geozone", label: "Geozone Report" },
    { value: "device_status", label: "Device Status Report" },
    { value: "fuel_consumption", label: "Fuel Consumption Report" },
  ];
  const logedInClientId = getCookie("_stl_ggl_ctc");
  // console.log('......',downloadableReports)
  useEffect(() => {
    const handleDiableInput = () => {
      if (getCookie("_stl_ggl_lvx") === "client") {
        setIsDisableInput(true);
      }
    };
    handleDiableInput();
  }, []);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const response = await getClients();
        const data = response.map(
          (client: { client_uid: string; client_name: string }) => ({
            value: client.client_uid,
            label: client.client_name,
          })
        );
        setClient(data);
      } catch (error) {
        toast.error(`${error}`);
      }
    };
    fetchClients();
  }, []);

  useEffect(() => {
    const fetchDevices = async () => {
      if (selectedClients.length > 0) {
        if (!selectedClients?.length && !logedInClientId) {
          return setUnits([]);
        }

        try {
          const accountId = selectedClients?.[0] || logedInClientId;
          const response = await getDevicesByClient(accountId);
          const data = response.data.map(
            (device: { device_imei: string; device_name: string }) => ({
              value: device.device_imei,
              label: device.device_name,
            })
          );
          setUnits(data);
        } catch (error) {
          toast.error(`${error}`);
          setUnits([]);
        }
      }
    };
    fetchDevices();
  }, [selectedClients, logedInClientId]);

  const fetchReports = async () => {
    setIsFetching(true);
    try {
      const types = [
        "trips",
        // "IGNITION_ON",
        "overspeeding",
        "IDILING",
        "geozone",
        "night_driving",
        "PARKING",
      ];
      const promises = types.map((type) =>
        getUserDownloadableReportsByType(type)
      );
      const results = await Promise.all(promises);
      const validReports = results.filter(Boolean).flat();
      setDownloadableReports(validReports);
      console.log("Fetched Reports:", validReports);
    } catch (error) {
      toast.error(`Error fetching reports: ${error}`);
    } finally {
      setIsFetching(false);
    }
  };

  useEffect(() => {
    if (selectedClients.length > 0) {
      fetchReports();
    }
  }, []);

  const handleFilterReports = async () => {
    setIsFetching(true);
    try {
      const response = await getDevicesReports(
        getCookie("_stl_ggl_ctc") || "",
        selectedUnits,
        startDate || "",
        endDate || "",
        exportType || "",
        selectedReports[0]
      );
      if (response) {
        toast.success("Report is processing");
        setFileUrl(response.file_url);
      }
    } catch (error) {
      toast.error(`${error}`);
    }
    setIsFetching(false);
  };

  const handleDownloadableReports = (reportUrl: string) => {
    setFileUrl(reportUrl);
    setModalShow(true);
  };

  const filteredReports = useMemo(() => {
    return downloadableReports.filter((r) =>
      r.report_type.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [downloadableReports, searchQuery]);

  const totalPages = Math.ceil(filteredReports.length / ITEMS_PER_PAGE);
  const paginatedReports = filteredReports.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Pagination handler
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // Generate pagination items
  const renderPaginationItems = () => {
    const items = [];
    const maxPagesToShow = 5; // Show up to 5 page numbers
    let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
    let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

    // Adjust startPage if endPage reaches totalPages
    if (endPage === totalPages) {
      startPage = Math.max(1, totalPages - maxPagesToShow + 1);
    }

    for (let page = startPage; page <= endPage; page++) {
      items.push(
        <Pagination.Item
          key={page}
          active={page === currentPage}
          onClick={() => handlePageChange(page)}
          aria-label={`Go to page ${page}`}
        >
          {page}
        </Pagination.Item>
      );
    }

    return items;
  };

  return (
    <div className="wrapper d-flex flex-column min-vh-100">
      <Header />
      <SearchSystem />
      <NavigationBar />

      <Container fluid>
        <Row className="justify-content-center mt-2">
          <Col md={4}>
            <Card>
              <Card.Body>
                <div>
                  <h5 className="mb-3">Generate Report</h5>
                  <p className="text-muted">
                    Select the report type, clients, and units to generate a
                    report.
                  </p>
                </div>
                <Form.Group className="mb-3">
                  <SearchableMultiSelect
                    options={reportOptions}
                    selectedValues={selectedReports}
                    onChange={setselectedReports}
                    placeholder="Select Report options..."
                    searchPlaceholder="Select Report options..."
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <SearchableMultiSelect
                    options={client}
                    selectedValues={selectedClients}
                    onChange={setselectedClients}
                    placeholder="Select Clients..."
                    searchPlaceholder="Select Clients..."
                    disabled={isDisableInput}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <SearchableMultiSelect
                    options={units}
                    selectedValues={selectedUnits}
                    onChange={setselectedUnits}
                    placeholder="Select Units..."
                    searchPlaceholder="Select Units..."
                  />
                </Form.Group>

                <Form.Group as={Row} className="mb-3">
                  <Form.Label column md={3}>
                    <b>Export Format</b>
                  </Form.Label>
                  <Col md={9}>
                    <Form.Select
                      onChange={(e) => setExportType(e.target.value)}
                    >
                      <option value={DefaultUnitChoice}>Choose Format</option>
                      <option value={PdfFormat}>PDF Format</option>
                      <option value={ExcelFormat}>Excel Format</option>
                    </Form.Select>
                  </Col>
                </Form.Group>

                <Form.Group as={Row} className="mb-3">
                  <Form.Label column md={3}>
                    <b>Start Date</b>
                  </Form.Label>
                  <Col md={9}>
                    <Form.Control
                      type="date"
                      value={startDate || ""}
                      onChange={(e) => setStartDate(e.target.value || null)}
                    />
                  </Col>
                </Form.Group>

                <Form.Group as={Row} className="mb-3">
                  <Form.Label column md={3}>
                    <b>End Date</b>
                  </Form.Label>
                  <Col md={9}>
                    <Form.Control
                      type="date"
                      value={endDate || ""}
                      onChange={(e) => setEndDate(e.target.value || null)}
                    />
                  </Col>
                </Form.Group>

                <div className="d-flex justify-content-end">
                  <Button
                    variant="primary"
                    onClick={handleFilterReports}
                    disabled={isFetching}
                  >
                    {isFetching ? (
                      <>
                        <Spinner
                          as="span"
                          animation="grow"
                          size="sm"
                          role="status"
                        />{" "}
                        Generating Report...
                      </>
                    ) : (
                      "Generate Report"
                    )}
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col md={8}>
            <Card>
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <InputGroup className="me-3" style={{ width: "300px" }}>
                    <InputGroup.Text>
                      <FaSearch />
                    </InputGroup.Text>
                    <Form.Control
                      placeholder="Search Reports..."
                      aria-label="Search Reports"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </InputGroup>
                  <Button
                    className="rounded-circle btn btn-soft-primary btn-icon btn-sm me-2"
                    onClick={() => fetchReports()}
                    aria-label="Refresh Reports"
                  >
                    <FaExchangeAlt size={20} />
                  </Button>
                </div>

                <Table striped bordered hover responsive>
                  <thead>
                    <tr>
                      <th>Report Type</th>
                      <th>Filter Stamp</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedReports.map((report) => (
                      <tr key={report.report_id}>
                        <td>{report.report_type}</td>
                        <td>{report.file_datestamp}</td>
                        <td>
                          <Badge
                            bg={
                              report.file_progress === "completed"
                                ? "success"
                                : "warning"
                            }
                          >
                            {report.file_progress}
                          </Badge>
                        </td>
                        <td>
                          <div
                            className="fs-18 rounded-circle shadow p-2 d-inline-flex align-items-center justify-content-center"
                            style={{
                              width: "50px",
                              height: "50px",
                              backgroundColor: "rgba(10, 141, 167, 0.1)",
                            }}
                            title="Download Report"
                          >
                            <FaFilePdf
                              size={20}
                              style={{ cursor: "pointer" }}
                              onClick={() =>
                                handleDownloadableReports(report.file_link)
                              }
                            />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>

                {isFetching ? (
                  <div className="d-flex justify-content-center align-items-center py-5">
                    <Spinner className="text-info" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </Spinner>
                    <h5 className="ms-2">Loading Reports...</h5>
                  </div>
                ) : filteredReports.length === 0 ? (
                  <div className="d-flex justify-content-center align-items-center py-5">
                    <h5>No Reports Available</h5>
                  </div>
                ) : null}

                {filteredReports.length > 0 && totalPages > 1 && (
                  <div className="d-flex justify-content-center align-items-center mt-3">
                    <Pagination className="mb-0">
                      <Pagination.Prev
                        disabled={currentPage === 1}
                        onClick={() => handlePageChange(currentPage - 1)}
                        aria-label="Previous page"
                      />
                      {renderPaginationItems()}
                      <Pagination.Next
                        disabled={currentPage === totalPages}
                        onClick={() => handlePageChange(currentPage + 1)}
                        aria-label="Next page"
                      />
                    </Pagination>
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      <ExportModal
        show={modalShow}
        onHide={() => setModalShow(false)}
        fileUrl={fileUrl}
      />

      <Footer />
    </div>
  );
};

export default Reports;
