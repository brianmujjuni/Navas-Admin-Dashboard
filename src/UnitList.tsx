import { useState, useEffect, useRef, useCallback } from "react";
import axios from "axios";
import Preloader from "./uis-basics/preloader";
import {
  blockDevice,
  deleteDvice,
  getUnitsGeofence,
  unlockDevice,
} from "./services/UnitsService";
import {
  FaBattleNet,
  FaBezierCurve,
  FaBoxOpen,
  FaBusAlt,
  FaCar,
  FaCog,
  FaDog,
  FaEdit,
  FaEllipsisV,
  FaExpeditedssl,
  FaFingerprint,
  FaMotorcycle,
  FaSearch,
  FaTabletAlt,
  FaTemperatureHigh,
  FaTrash,
  FaTruck,
} from "react-icons/fa";
import {
  Badge,
  Card,
  Col,
  Dropdown,
  Form,
  InputGroup,
  Row,
  Table,
} from "react-bootstrap";
import { FaDeleteLeft, FaPerson } from "react-icons/fa6";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import UpdateUnits from "./components/unints/updateUnits";
function UnitListing() {
  // const [unitsList, setUnitsList] = useState<
  //   { value: string; label: string }[]
  // >([]);
  const [unitsList, setUnitsList] = useState<any[]>([]); // Adjusted to any[] for flexibility
  const [showOptions, setShowOptions] = useState(false);
  const [isShowEditModal, setIsShowEditModal] = useState(false);
  const [selectedUnit, setSelectedUnit] = useState<any>(null); // Adjusted to any for flexibility

  const handleShowOptions = () => {
    setShowOptions(!showOptions);
  };

  useEffect(() => {
    getAllConfigured_Units();
  }, []);

  function getAllConfigured_Units() {
    let payloadObjt = {
      data: {
        data_level: "inhouse",
        account_uid: "NTI5NjAwODAxMTI2MjIyODA=",
      },
    };
    axios
      .post(
        "https://narvas.3dservices.co.ug/devices/configured/all",
        payloadObjt,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        if (response.data && response.data.status === "success") {
          console.log("Units data:", response);
          // const unitsData = response.data.data.map((unit: any) => ({
          //   value: unit.device_uid,
          //   label: unit.device_name,
          // }));
          setUnitsList(response.data.data);
        }
      })
      .catch((error) => {
        console.error("Error fetching units:", error);
      });
  }

  const fetchDevicesGeofences = useCallback(async (deviceId: String) => {
    try {
      const response = await getUnitsGeofence(deviceId);
      if (response) {
        console.log("Devices in geofence:", response);
      }
    } catch (error) {
      console.error("Error fetching devices:", error);
    }
  }, []);

  const blockDeviceAccess = useCallback(async (deviceImei: String) => {
    try {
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
          Swal.fire({
            title: "Success!",
            text: "Action has passed.",
            icon: "success",
          });

          try {
            const res = await blockDevice(deviceImei);
            if (res) {
              console.log(res);
              toast("Successfully blocked Device", {
                type: "success",
                position: "top-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
              });
            }
          } catch (error) {}
        }
      });
    } catch (error) {}
  }, []);

  const unlockDeviceAccess = useCallback(async (deviceImei: String) => {
    try {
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
          Swal.fire({
            title: "Success!",
            text: "Action has passed.",
            icon: "success",
          });

          try {
            const res = await unlockDevice(deviceImei);
            if (res) {
              toast("Successfully Unblocked Device", {
                type: "success",
                position: "top-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
              });
            }
          } catch (error) {}
        }
      });
    } catch (error) {}
  }, []);
  const deleteDevice = useCallback(async (deviceImei: String) => {
    try {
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
          Swal.fire({
            title: "Success!",
            text: "Action has passed.",
            icon: "success",
          });

          try {
            const res = await deleteDvice(deviceImei);
            if (res) {
              console.log(res);
              toast("Successfully Deleted Device", {
                type: "success",
                position: "top-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
              });
            }
          } catch (error) {}
        }
      });
    } catch (error) {}
  }, []);

  const handleUnitUpdate = useCallback(() => {
    setIsShowEditModal(true);
    console.log()
  }, []);

  //getAllConfigured_Units();

  return (
    <>
      <Col
        md={12}
        className="d-flex flex-column"
        style={{
          height: "calc(100vh - [HEADER_HEIGHT])",
          minHeight: "100px", // Set your minimum height here
        }}
      >
        <Row className="flex-grow-1 g-0">
          <Col className="d-flex flex-column h-100">
            <Card className="shadow-sm flex-grow-1 h-100 d-flex flex-column">
              <Card.Body className="p-0 d-flex flex-column overflow-hidden">
                {/* Table Header (optional filter/search bar) */}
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
                        />
                      </InputGroup>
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
                        <th className="ps-4 py-3 text-nowrap">Unit Name</th>
                        <th className="py-3 text-nowrap">IMEI</th>
                        <th className="py-3 text-nowrap">Client Name</th>
                        <th className="py-3 text-nowrap">Hardware</th>
                        <th className="py-3 text-nowrap">Sim Card</th>
                        <th className="py-3 text-nowrap">Device Status</th>
                        <th className="pe-4 py-3 text-end">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {unitsList.map((unit) => (
                        <tr key={unit.device_imei} className="align-middle">
                          <td
                            className="ps-4 text-truncate"
                            style={{ maxWidth: "200px" }}
                          >
                            <div className="d-flex align-items-center">
                              <div className="me-2">
                                {unit.car_type === "Car" ? (
                                  <FaCar size={16} className="text-primary" />
                                ) : unit.car_type === "Truck" ? (
                                  <FaTruck size={16} className="text-primary" />
                                ) : unit.car_type === "Person" ? (
                                  <FaPerson
                                    size={16}
                                    className="text-primary"
                                  />
                                ) : unit.car_type === "Motorcycle" ? (
                                  <FaMotorcycle
                                    size={16}
                                    className="text-primary"
                                  />
                                ) : unit.car_type === "CyberTruck" ? (
                                  <FaBusAlt
                                    size={16}
                                    className="text-primary"
                                  />
                                ) : unit.car_type === "Animal" ? (
                                  <FaDog size={16} className="text-primary" />
                                ) : unit.car_type ===
                                  "Gas Station Dispensor" ? (
                                  <FaTemperatureHigh
                                    size={16}
                                    className="text-primary"
                                  />
                                ) : (
                                  <FaTabletAlt
                                    size={16}
                                    className="text-info"
                                  />
                                )}
                              </div>
                              {unit.device_name}
                            </div>
                          </td>
                          <td>
                            <code>{unit.device_imei}</code>
                          </td>
                          <td
                            className="text-truncate"
                            style={{ maxWidth: "150px" }}
                          >
                            {unit.client_name}
                          </td>
                          <td>
                            <Badge
                              bg="light"
                              text="dark"
                              className="text-nowrap"
                            >
                              {unit.hardware}
                            </Badge>
                          </td>
                          <td>{unit.simcard}</td>
                          <td>
                            <Badge
                              bg={
                                unit.billing_status === "active"
                                  ? "success"
                                  : "secondary"
                              }
                              pill
                              className="text-capitalize"
                            >
                              {unit.billing_status}
                            </Badge>
                          </td>
                          <td className="pe-4 text-end">
                            <Dropdown align="end">
                              <Dropdown.Toggle
                                variant="link"
                                className="text-dark p-0"
                              >
                                <FaEllipsisV size={14} />
                              </Dropdown.Toggle>
                              <Dropdown.Menu>
                                <Dropdown.Item onClick={()=>handleUnitUpdate()}>
                                  <FaEdit className="me-2" size={16} />
                                  <span className="fs-6 text ">
                                    Edit Properties
                                  </span>
                                </Dropdown.Item>
                                <Dropdown.Divider />
                                <Dropdown.Item>
                                  <FaCog className="me-1" size={16} />
                                  <span className="fs-6 text  ">
                                    Configs & Properties
                                  </span>
                                </Dropdown.Item>
                                <Dropdown.Divider />
                                <Dropdown.Item
                                  onClick={() =>
                                    blockDeviceAccess(unit.device_imei)
                                  }
                                >
                                  <FaExpeditedssl className="me-4" size={16} />
                                  <span className="fs-6 text">
                                    Block Access
                                  </span>
                                </Dropdown.Item>
                                <Dropdown.Divider />
                                <Dropdown.Item
                                  onClick={() =>
                                    unlockDeviceAccess(unit.device_imei)
                                  }
                                >
                                  <FaFingerprint className="me-4" size={16} />
                                  <span className="fs-6 text">
                                    Enable Access
                                  </span>
                                </Dropdown.Item>
                                <Dropdown.Divider />
                                <Dropdown.Item>
                                  <FaBezierCurve className="me-1" size={16} />
                                  <span className="s-6 text">
                                    Manage Events
                                  </span>
                                </Dropdown.Item>
                                <Dropdown.Divider />
                                <Dropdown.Item>
                                  <FaBattleNet className="me-1" size={16} />
                                  <span className="s-6 text">
                                    Manage Geozones
                                  </span>
                                </Dropdown.Item>
                                <Dropdown.Divider />
                                <Dropdown.Item
                                  className="text-danger"
                                  onClick={() => deleteDevice(unit.device_imei)}
                                >
                                  <FaTrash className="me-2" /> Delete
                                </Dropdown.Item>
                              </Dropdown.Menu>
                            </Dropdown>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>

                {/* Empty State */}
                {unitsList.length === 0 && (
                  <div className="flex-grow-1 d-flex flex-column justify-content-center align-items-center">
                    <FaBoxOpen size={48} className="text-muted mb-3" />
                    <h5>No Devices Found</h5>
                    <p className="text-muted mb-4">
                      Add a new device to get started
                    </p>
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Col>
      <UpdateUnits
        isModalOpen={isShowEditModal}
        onClose={() => setIsShowEditModal(false)}
      />
      {/* <br />
      <div className="row">
        <div className="col-md-10" style={{ marginLeft: "2%" }}>
          <input
            type="text"
            id="search-unit"
            name="search-unit"
            className="form-control"
            placeholder="Search Unit..."
            onChange={(e) => {
              const searchTerm = e.target.value.toLowerCase();
              if (searchTerm === "") {
                setUnitsList([]); // Clear the list temporarily
                setTimeout(() => getAllConfigured_Units(), 500); // Simulate loading delay
              } else {
                setUnitsList((prevUnits) =>
                  prevUnits.filter((unit) =>
                    unit.label.toLowerCase().includes(searchTerm)
                  )
                );
              }
            }}
          />
        </div>
      </div>

      <br />
      <div
        style={{
          maxHeight: "calc(100vh - 200px)",
          overflowY: "auto",
          textAlign: "left",
        }}
        className="list-group "
      >
        {unitsList.length === 0 ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "100%",
            }}
          >
            <Preloader />
          </div>
        ) : (
          unitsList.map((unit, index) => (
            <div className="" key={index}>
              <a
                key={unit.value || index}
                href="#"
                className="list-group-item list-group-item-action d-flex justify-content-between position-relative shadow "
              >
                {unit.label}{" "}
                <FaEllipsisV onClick={() => handleShowOptions()} size={14} />
              </a>
              {showOptions && (
                <ListGroup
                  className="position-absolute top-100 start-0 mt-1 rounded text-bg-secondary shadow"
                  style={{ zIndex: 1000, minWidth: "100px" }}
                >
                  <ListGroup.Item className="list-group-item-action d-flex justify-content-between">
                    <FaEdit className="me-4" size={16} />
                    <span className="fs-6 text ">Edit Properties</span>
                  </ListGroup.Item>
                  <ListGroup.Item className="list-group-item-action d-flex justify-content-between">
                    <FaCog className="me-1" size={16} />
                    <span className="fs-6 text  ">Configs & Properties</span>
                  </ListGroup.Item>
                  <ListGroup.Item className="list-group-item-action d-flex justify-content-between">
                    <FaExpeditedssl className="me-4" size={16} />
                    <span className="fs-6 text">Block Access</span>
                  </ListGroup.Item>
                  <ListGroup.Item className="list-group-item-action d-flex justify-content-between">
                    <FaFingerprint className="me-4" size={16} />
                    <span className="fs-6 text">Enable Access</span>
                  </ListGroup.Item>
                  <ListGroup.Item className="list-group-item-action d-flex justify-content-between">
                    <FaBezierCurve className="me-1" size={16} />
                    <span className="s-6 text">Manage Events</span>
                  </ListGroup.Item>
                  <ListGroup.Item className="list-group-item-action d-flex justify-content-between">
                    <FaBattleNet className="me-1" size={16} />
                    <span className="s-6 text">Manage Geozones</span>
                  </ListGroup.Item>
                  <ListGroup.Item className="list-group-item-action d-flex justify-content-between">
                    <FaDeleteLeft className="" size={16} />
                    <span className="s-6 text">Delete</span>
                  </ListGroup.Item>
                </ListGroup>
              )}
            </div>
          ))
        )}
      </div> */}
    </>
  );
}

export default UnitListing;
