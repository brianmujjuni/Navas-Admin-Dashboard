import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import SearchSystem from "./search_system";
import NavigationBar from "./navbar";
import Header from "./header";
import PreviousReportsLog from "./Previous_Reports_Log";
import Footer from "./footer";
import SearchableMultiSelect from "./components/global/SearchableFilter";
import { useEffect, useState } from "react";
import { getClients, getDevicesByClient } from "./services/ReportsService";
import { toast } from "react-toastify";
import { set } from "zod";
const DefaultUnitChoice = "";
const PdfFormart = "pdf";
const ExcellFormart = "excel";

const Reports = () => {
  const [selectedClients, setselectedClients] = useState<string[]>([]);
  const [selectedReports, setselectedReports] = useState<string[]>([]);
  const [units,setUnits] = useState([]);
  const [selectedUnits, setselectedUnits] = useState<string[]>([]);
  const [client, setClient] = useState([]);
  const options = [
    { value: "pdf", label: "PDF" },
    { value: "excel", label: "Excel" },
    { value: "csv", label: "CSV" },
    { value: "xml", label: "XML" },
    { value: "json", label: "JSON" },
  ];

  const reportOptions = [
    { value: "overspeeding", label: "Overspeeding Report" },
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
    const fetchDevices = async()=>{
      try{
        const response = await getDevicesByClient("4059196375948222288046452781a5fd1a");
        if(response){
          const data = response.data.map((device: any) => ({
            value: device.device_name,
            label: device.device_name,
          }));
          console.log("Devices",data);
          setUnits(data);
          // console.log(response.data);
        }
      }catch(error){
        toast(`Error fetching devices: ${error}`, {
          type: "error",
          position: "top-right",
          autoClose: 5000,
        });
      }
    }
    fetchDevices();
  }, [selectedClients]);

  return (
    <>
      <div className="wrapper">
        <Header />
        <SearchSystem />
        <NavigationBar />

        <Container className="page-content">
          <div className="page-container">
            <br />
            <Row>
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

                        {/* <div className="mt-3">
                          <strong>Selected values:</strong>
                          <pre>{JSON.stringify(selectedOptions, null, 2)}</pre>
                        </div> */}
                      </Col>
                    </Row>
                   
                   
                    <Row>
                      <Col md={5}>
                        <h5>
                          <b>Units</b>
                        </h5>
                      </Col>
                      <Col md={7}>
                        <Form.Select>
                          <option value={DefaultUnitChoice}>Choose Unit</option>
                        </Form.Select>
                      </Col>
                    </Row>
                    <br />
                    <Row>
                      <Col md={5}>
                        <h5>
                          <b>Export Format</b>
                        </h5>
                      </Col>
                      <Col md={7}>
                        <Form.Select>
                          <option value={DefaultUnitChoice}>
                            Choose Format
                          </option>
                          <option value={PdfFormart}>PDF Format</option>
                          <option value={ExcellFormart}>Excell Format</option>
                        </Form.Select>
                      </Col>
                    </Row>
                    <br />
                    <Row>
                      <Col md={5}>
                        <h5>
                          <b>Start Date</b>
                        </h5>
                      </Col>
                      <Col md={7}>
                        <Form.Control
                          type="date"
                          placeholder="YYYY-MM-DD"
                          required
                        />
                      </Col>
                    </Row>
                    <br />
                    <Row>
                      <Col md={5}>
                        <h5>
                          <b>End Date</b>
                        </h5>
                      </Col>
                      <Col md={7}>
                        <Form.Control
                          type="date"
                          placeholder="YYYY-MM-DD"
                          required
                        />
                      </Col>
                    </Row>
                    <br />

                    <Button
                      variant="primary"
                      type="submit"
                      style={{ float: "right" }}
                    >
                      Generate Report
                    </Button>
                    <br />
                  </Card.Body>
                </Card>
              </Col>

              <Col md={8}>
                <Card>
                  <Card.Body>
                    <PreviousReportsLog />
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </div>

          <Footer />
        </Container>
      </div>
    </>
  );
};

export default Reports;
