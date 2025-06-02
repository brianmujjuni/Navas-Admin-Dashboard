<<<<<<< HEAD
import SearchSystem from "./search_system";
import NavigationBar from "./navbar";
import Header from "./header";
import PreviousReportsLog from "./Previous_Reports_Log";
import Footer from "./footer";
=======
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
} from "react-bootstrap";
import SearchSystem from "./search_system";
import NavigationBar from "./navbar";
import Header from "./header";

import Footer from "./footer";
import SearchableMultiSelect from "./components/global/SearchableFilter";
import { useEffect, useState } from "react";
import {
  getClients,
  getDevicesByClient,
  getDevicesReports,
  getUserDownloadableReports,
} from "./services/ReportsService";
import { toast } from "react-toastify";
import ExportModal from "./components/global/ExportModal";
import { FaFilePdf } from "react-icons/fa6";
import { getCookie } from "./services/UserService";
>>>>>>> repo-b/mvpGeofence

const DefaultUnitChoice = "";
const PdfFormart = "pdf";
const ExcellFormart = "excel";

const Reports = () => {
<<<<<<< HEAD
  return (
    <>
      <div className="wrapper">
=======
  const [selectedClients, setselectedClients] = useState<string[]>([]);
  const [selectedReports, setselectedReports] = useState<string[]>([]);
  const [units, setUnits] = useState([]);
  const [selectedUnits, setselectedUnits] = useState<string[]>([]);
  const [startDate, setStartDate] = useState<string | null>(null);
  const [endDate, setEndDate] = useState<string | null>(null);
  const [client, setClient] = useState([]);
  const [exportType, setExportType] = useState<string | null>(null);
  const [isFetching, setIsFetching] = useState(false);
  const [fileUrl, setFileUrl] = useState("");
  const [downloadableReports, setDownloadableReports] = useState([]);
  const [modalShow, setModalShow] = useState(false);
  const options = [
    { value: "pdf", label: "PDF" },
    { value: "excel", label: "Excel" },
    { value: "csv", label: "CSV" },
    { value: "xml", label: "XML" },
    { value: "json", label: "JSON" },
  ];

  const reportOptions = [
    { value: "overspeeding", label: "Overspeeding Report" },
    { value: "trips", label: "Trips Report" },
    { value: "idiling", label: "Idiling Report" },
    { value: "parking", label: "Parking Report" },
    { value: "night_driving", label: "Night Driving Report" },
    { value: "stoppage", label: "Stoppage Report" },
    { value: "harsh_acceleration", label: "Harsh Acceleration Report" },
    { value: "harsh_breaking", label: "Harsh Breaking Report" },
    { value: "harsh_cornering", label: "Harsh Cornering Report" },
    { value: "fuel_consumption", label: "Fuel Consumption Report" },
    { value: "engine_hours", label: "Engine Hours Report" },
    { value: "engine_status", label: "Engine Status Report" },
    { value: "battery_status", label: "Battery Status Report" },
    { value: "device_status", label: "Device Status Report" },
    { value: "device_config", label: "Device Configuration Report" },
    { value: "device_communication", label: "Device Communication Report" },
    { value: "device_location", label: "Device Location Report" },
    { value: "device_speed", label: "Device Speed Report" },
    { value: "device_temperature", label: "Device Temperature Report" },
    { value: "device_voltage", label: "Device Voltage Report" },
    { value: "device_fuel", label: "Device Fuel Report" },
    { value: "device_ignition", label: "Device Ignition Report" },
    { value: "device_acceleration", label: "Device Acceleration Report" },
    { value: "device_breaking", label: "Device Breaking Report" },
  ];
  
  useEffect(() => {
    const fetchClients = async () => {
      try {
        const response = await getClients();
        if (response) {
          // console.log(response);
          // Assuming response.data is an array of client objects
          const data = response.map((client: any) => ({
            value: client.client_uid,
            label: client.client_name,
          }));

          // Set the options for the SearchableMultiSelect component
          setClient(data);
        }
      } catch (error) {
        toast(`Error fetching clients: ${error}`, {
          type: "error",
          position: "top-right",
          autoClose: 5000,
        });
      }
    };
    fetchClients();
  }, []);

  useEffect(() => {
    const fetchDevices = async () => {
      // Early return if selectedClients is empty
      if (selectedClients.length === 0) {
        setUnits([]); // Clear devices when no client is selected
        return;
      }

      try {
        // Use the first selected client (assuming selectedClients[0] is the accountId)
        const accountId = selectedClients[0];
        const response = await getDevicesByClient(accountId);

        if (response?.data) {
          const data = response.data.map((device: any) => ({
            value: device.device_imei,
            label: device.device_name,
          }));
          setUnits(data);
        }
      } catch (error) {
        toast.error(`Error fetching devices: ${error}`, {
          position: "top-right",
          autoClose: 5000,
        });
        setUnits([]); // Clear devices on error
      }
    };

    fetchDevices();
  }, [selectedClients]);

  useEffect(() => {
    
    const fetchAllDownloadableReports = async () => {
      try {
        const response = await getUserDownloadableReports();
        if (response) {
          // console.log('hello',response);
          setDownloadableReports(response);
        }
      } catch (error) {
        toast.error(`Error fetching devices: ${error}`, {
          position: "top-right",
          autoClose: 5000,
        });
      }
    };

    fetchAllDownloadableReports();
  }, []);

  const handleFilterReports = async () => {
    setIsFetching(true);
    try {
      const response = await getDevicesReports(
        // selectedClients[0],
        getCookie("_stl_ggl_ctc") || "",
        selectedUnits,
        startDate || "",
        endDate || "",
        exportType || "",
        selectedReports[0]
      );

      if (response) {
        toast("Report is processing", { type: "success" });
        setFileUrl(response.file_url);
      }
    } catch (error) {
      toast.error(`Error fetching devices: ${error}`, {
        position: "top-right",
        autoClose: 5000,
      });
    }
    setIsFetching(false);
  };
  const handleDowloadableReports = (reportUrl: string) => {
    console.log(reportUrl);
    setFileUrl(reportUrl);
    setModalShow(true);
  };
  return (
    <>
      <div className="wrapper d-flex flex-column min-vh-100">
>>>>>>> repo-b/mvpGeofence
        <Header />
        <SearchSystem />
        <NavigationBar />

<<<<<<< HEAD
        <div className="page-content">
          <div className="page-container">
            <br />
            <div className="row">
              <div className="col-md-4">
                <div className="card">
                  <div className="card-body">
                    <div className="row">
                      <div className="col-md-5">
                        <h5>
                          <b>Type Of Report</b>
                        </h5>
                      </div>
                      <div className="col-md-7">
                        <select className="form-select">
                          <option value={DefaultUnitChoice}>Choose Type</option>
                          <option value="trips">Trips Report</option>
                          <option value="overspeeding">
                            Overspeeding Report
                          </option>
                          <option value="idiling">Idiling Report</option>
                          <option value="parking">Parking Report</option>
                          <option value="night_driving">
                            Night Driving Report
                          </option>
                        </select>
                      </div>
                    </div>
                    <br />
                    <div className="row">
                      <div className="col-md-5">
                        <h5>
                          <b>Client</b>
                        </h5>
                      </div>
                      <div className="col-md-7">
                        <select className="form-select">
                          <option value={DefaultUnitChoice}>
                            Choose Client
                          </option>
                        </select>
                      </div>
                    </div>
                    <br />
                    <div className="row">
                      <div className="col-md-5">
                        <h5>
                          <b>Units</b>
                        </h5>
                      </div>
                      <div className="col-md-7">
                        <select className="form-select">
                          <option value={DefaultUnitChoice}>Choose Unit</option>
                        </select>
                      </div>
                    </div>
                    <br />
                    <div className="row">
                      <div className="col-md-5">
                        <h5>
                          <b>Export Format</b>
                        </h5>
                      </div>
                      <div className="col-md-7">
                        <select className="form-select">
                          <option value={DefaultUnitChoice}>
                            Choose Format
                          </option>
                          <option value={PdfFormart}>PDF Format</option>
                          <option value={ExcellFormart}>Excell Format</option>
                        </select>
                      </div>
                    </div>
                    <br />
                    <div className="row">
                      <div className="col-md-5">
                        <h5>
                          <b>Start Date</b>
                        </h5>
                      </div>
                      <div className="col-md-7">
                        <input
                          type="date"
                          className="form-control"
                          placeholder="YYYY-MM-DD"
                          required
                        />
                      </div>
                    </div>
                    <br />
                    <div className="row">
                      <div className="col-md-5">
                        <h5>
                          <b>End Date</b>
                        </h5>
                      </div>
                      <div className="col-md-7">
                        <input
                          type="date"
                          className="form-control"
                          placeholder="YYYY-MM-DD"
                          required
                        />
                      </div>
                    </div>
                    <br />

                    <button
                      type="submit"
                      className="btn btn-primary"
                      style={{ float: "right" }}
                    >
                      Generate Report
                    </button>
                    <br />
                  </div>
                </div>
              </div>

              <div className="col-md-8">
                <div className="card">
                  <div className="card-body">
                    <PreviousReportsLog></PreviousReportsLog>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Footer />
        </div>
=======
        <Container fluid>
          <Row md={12} className="justify-content-center mt-2">
            <Col md={4}>
              <Card>
                <Card.Body>
                  <Row className="">
                    <Col md={12}>
                      <Form.Group className="mb-3">
                        <SearchableMultiSelect
                          options={reportOptions}
                          selectedValues={selectedReports}
                          onChange={setselectedReports}
                          placeholder="Select Report options..."
                          searchPlaceholder="Select Report options..."
                        />
                      </Form.Group>

                      {/* <div className="mt-3">
                          <strong>Selected values:</strong>
                          <pre>{JSON.stringify(selectedOptions, null, 2)}</pre>
                        </div> */}
                    </Col>
                  </Row>
                  <Row className="">
                    <Col md={12}>
                      <Form.Group className="mb-3">
                        <SearchableMultiSelect
                          options={client}
                          selectedValues={selectedClients}
                          onChange={setselectedClients}
                          placeholder="Select Clients..."
                          searchPlaceholder="Select Clients..."
                        />
                      </Form.Group>

                      {/* <div className="mt-3">
                          <strong>Selected values:</strong>
                          <pre>{JSON.stringify(selectedOptions, null, 2)}</pre>
                        </div> */}
                    </Col>
                  </Row>
                  <Row className="">
                    <Col md={12}>
                      <Form.Group className="mb-3">
                        <SearchableMultiSelect
                          options={units}
                          selectedValues={selectedUnits}
                          onChange={setselectedUnits}
                          placeholder="Select Units..."
                          searchPlaceholder="Select Units..."
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Row>
                    <Col md={3}>
                      <h5>
                        <b>Export Format</b>
                      </h5>
                    </Col>
                    <Col md={9}>
                      <Form.Select
                        onChange={(e) => setExportType(e.target.value)}
                      >
                        <option value={DefaultUnitChoice}>Choose Format</option>
                        <option value={PdfFormart}>PDF Format</option>
                        <option value={ExcellFormart}>Excell Format</option>
                      </Form.Select>
                    </Col>
                  </Row>
                  <br />
                  <Row>
                    <Col md={3}>
                      <h5>
                        <b>Start Date</b>
                      </h5>
                    </Col>
                    <Col md={9}>
                      <Form.Group controlId="formStartDate">
                        <Form.Control
                          type="date"
                          placeholder="YYYY-MM-DD"
                          required
                          value={startDate || ""}
                          // min={new Date().toISOString().split("T")[0]} // Optional: set min date to today
                          onChange={(e) => {
                            const selectedDate = e.target.value;
                            if (selectedDate) {
                              setStartDate(selectedDate);
                            } else {
                              // Handle empty date if needed
                              setStartDate(null);
                            }
                          }}
                        />
                        <Form.Text className="text-muted">
                          Please select a valid date
                        </Form.Text>
                      </Form.Group>
                    </Col>
                  </Row>
                  <br />
                  <Row md={12}>
                    <Col md={3}>
                      <h5>
                        <b>End Date</b>
                      </h5>
                    </Col>
                    <Col md={9}>
                      <Form.Group controlId="formEndtDate">
                        <Form.Control
                          type="date"
                          placeholder="YYYY-MM-DD"
                          required
                          value={endDate || ""}
                          min={new Date().toISOString().split("T")[0]} // Optional: set min date to today
                          onChange={(e) => {
                            const selectedDate = e.target.value;
                            if (selectedDate) {
                              setEndDate(selectedDate);
                            } else {
                              // Handle empty date if needed
                              setEndDate(null);
                            }
                          }}
                        />
                        <Form.Text className="text-muted">
                          Please select a valid date
                        </Form.Text>
                      </Form.Group>
                    </Col>
                  </Row>
                  {isFetching ? (
                    <Button variant="primary" disabled>
                      <Spinner
                        as="span"
                        animation="grow"
                        size="sm"
                        role="status"
                        aria-label="Generating report"
                      />
                      Generating Report...
                    </Button>
                  ) : (
                    <Button
                      variant="primary"
                      type="submit"
                      style={{ float: "right" }}
                      onClick={handleFilterReports}
                      disabled={isFetching} // Optional: in case state changes during click
                    >
                      Generate Report
                    </Button>
                  )}
                  <br />
                </Card.Body>
              </Card>
            </Col>

            <Col md={8}>
              <Card>
                <Card.Body>
                  {/* user downloadable reports */}
                  <Table striped bordered hover responsive>
                    <thead className="">
                      <tr>
                        <th>Report Type</th>
                        <th>Filter Stamp</th>
                        <th>Report Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {downloadableReports.map((report: any) => (
                        <tr key={report.report_id} className="tr">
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
                            </Badge>{" "}
                          </td>
                          <td>
                            <div
                              className="fs-18 rounded-circle shadow p-2 d-inline-flex align-items-center justify-content-center"
                              style={{
                                width: "50px",
                                height: "50px",
                                backgroundColor: "rgba(10, 141, 167, 0.1)",
                              }}
                            >
                              <FaFilePdf
                                size={20}
                                onClick={() => handleDowloadableReports(report?.file_link)}
                                style={{ cursor: "pointer" }}
                              />
                              <ExportModal
                                show={modalShow}
                                onHide={() => setModalShow(false)}
                                fileUrl={fileUrl}
                              />
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>

                  {/* <PreviousReportsLog /> */}
                  {/* {fileUrl && <PDFExportComponent pdfUrl={fileUrl} />} */}
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
        <Footer />
>>>>>>> repo-b/mvpGeofence
      </div>
    </>
  );
};

export default Reports;
