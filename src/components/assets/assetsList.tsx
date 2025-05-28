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
import { FaMedrt, FaSearch } from "react-icons/fa";
import CreateAssets from "./createAssets";

export default function assetsList() {
  const [isShowModal, setIshowModal] = useState(false);
  const [assets,setAssets] = useState<any[]>([]);
    
  useEffect(()=>{

  },[]);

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
                        />
                      </InputGroup>
                      <Button className="rounded-circle btn btn-soft-primary btn-icon btn-sm me-2" onClick={() => setIshowModal(true)}>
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
                        <th className="pe-4 py-3 text-end">Client</th>
                        <th className="pe-4 py-3 text-end">Service Provider</th>
                      </tr>
                    </thead>
                    <tbody>
                      {/* Example data, replace with actual data */}
                      <tr>
                        <td className="ps-4">Model A</td>
                        <td className="ps-4">Vendor X</td>
                        <td className="pe-4 text-end">123456789012345</td>
                        <td className="pe-4 text-end">Client 1</td>
                        <td className="pe-4 text-end">Provider Y</td>
                      </tr>
                      {/* Repeat for more assets */}
                    </tbody>
                  </Table>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Col>
      <CreateAssets isModalOpen={isShowModal} onClose={()=>setIshowModal(false)}/>
    </>
  );
}
