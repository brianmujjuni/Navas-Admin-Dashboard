import { useState, useEffect, useRef, useCallback, useMemo } from "react";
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
  FaCloudsmith,
  FaCog,
  FaDog,
  FaEdit,
  FaEllipsisV,
  FaExchangeAlt,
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
  Button,
  Card,
  Col,
  Dropdown,
  Form,
  InputGroup,
  Row,
  Table,
} from "react-bootstrap";
import { FaPerson } from "react-icons/fa6";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import UpdateUnits from "./components/unints/updateUnits";

import ManageGeozones from "./components/unints/manageGeozones";
import ManageDeviceEvents from "./components/unints/manageDeviceEvents";
import ConfigsProperties from "./components/unints/configsProperties";
import UnitDetails from "./components/unints/unitDetails";
import { getCookie } from "./services/UserService";

function UnitListing() {
  // const [unitsList, setUnitsList] = useState<
  //   { value: string; label: string }[]
  // >([]);
  const [unitsList, setUnitsList] = useState<any[]>([]); // Adjusted to any[] for flexibility
  const [showOptions, setShowOptions] = useState(false);
  const [isShowEditModal, setIsShowEditModal] = useState(false);
  const [isShowDetailsModal, setIsShowDetailsModal] = useState(false);
  // const [selectedUnit, setSelectedUnit] = useState<any>(null);
  const [selectedDevice, setSelectedDevice] = useState<any>({});
  const [isShowManageGeozones, setIsShowManageGeozones] = useState(false);
  const [isShowConfigsProperties, setIsShowConfigsProperties] = useState(false);
  const [selectedDeviceGeo, setSelectedDeviceGeo] = useState("");
  const [isShowDeviceEventsModal, setIsShowDeviceEventsModal] = useState(false);
  const [selectedEventsDevice, setSelectedEventsDevice] = useState<any>({});
  const [selectedConfigDevice, setSelectedConfigDevice] = useState<any>({});
  const [hardwareType, setHardwareType] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [isloading, setIsLoading] = useState(true);
  const ITEMS_PER_PAGE = 10;
  const userAccountLevel = getCookie("_stl_ggl_lvx");

  const handleShowOptions = () => {
    setShowOptions(!showOptions);
  };
  const handleManageGeofences = (deviceImei: string) => {
    setIsShowManageGeozones(true);
    setSelectedDeviceGeo(deviceImei);
  };

  const handleManageDeviceEvents = (deviceImei: string) => {
    setIsShowDeviceEventsModal(true);
    setSelectedEventsDevice(deviceImei);
  };

  const handleConfigsProperties = (
    device_imei: string,
    hardwareType: string
  ) => {
    setIsShowConfigsProperties(true);
    setSelectedConfigDevice(device_imei);
    setHardwareType(hardwareType);
  };
  useEffect(() => {
    getAllConfigured_Units();
  }, []);

  // useEffect(()=>{
  //   const fetchUnits = async () => {
  //     try {
  //       setLoading(true);
  //       await customAxios.post("/devices/configured/all", {
  //         params: {
  //           data_level: "inhouse",
  //           account_uid: "NTI5NjAwODAxMTI2MjIyODA=",
  //         },
  //       })
  //       .then((response) => {
  //         if (response.data && response.data.status === "success") {
  //           setUnitsList(response.data.data);
  //         }
  //       });
  //     } catch (error) {
  //       console.error("Error fetching units:", error);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchUnits();
  // },[])
  function getAllConfigured_Units() {
    setIsLoading(true);
    const payloadObjt = {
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
          setUnitsList(response.data.data);
        }
      })
      .catch((error) => {
        console.error("Error fetching units:", error);
      })
      .finally(() => {
        setIsLoading(false); // ✅ properly set loading to false only when done
      });
  }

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

  const handleUnitUpdate = useCallback(
    (
      device_imei: String,
      device_name: String,
      simcard: String,
      current_simcard: String,
      car_make: String,
      car_model: String,
      client: String,
      vin_number: String,
      car_type: String,
      client_uid: String
    ) => {
      setIsShowEditModal(true);
      setSelectedDevice({
        device_imei,
        device_name,
        simcard,
        current_simcard,
        car_model,
        client,
        vin_number,
        car_type,
        car_make,
        client_uid,
      });
    },
    []
  );

  const handleShowDetails = (
    device_imei: String,
    device_name: String,
    simcard: String,
    current_simcard: String,
    car_make: String,
    car_model: String,
    client: String,
    vin_number: String,
    car_type: String,
    client_uid: String
  ) => {
    setIsShowDetailsModal(true);
    setSelectedDevice({
      device_imei,
      device_name,
      simcard,
      current_simcard,
      car_model,
      client,
      vin_number,
      car_type,
      car_make,
      client_uid,
    });
  };
  // Search functionality
  const filterUnits = useMemo(() => {
    return unitsList.filter((r) =>
      r.device_name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [unitsList, searchQuery]);

  //handle pagination
  const totalPages = Math.ceil(filterUnits.length / ITEMS_PER_PAGE);
  const paginatedUnits = filterUnits.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );
  //  if (isloading) {
  //   return (
  //     <div className="flex-grow-1 d-flex flex-column justify-content-center align-items-center">
  //       <div className="spinner-grow text-info" role="status">
  //         <span className="visually-hidden">Loading...</span>
  //       </div>
  //       <h5>Loading Units...</h5>
  //     </div>
  //   );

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
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                        />
                      </InputGroup>
                      <Button
                        className="rounded-circle btn btn-soft-primary btn-icon btn-sm me-2"
                        onClick={() => getAllConfigured_Units()}
                      >
                        <FaExchangeAlt className="" size={20} />
                      </Button>
                    </div>
                  </div>
                </div>

                <div
                  className="flex-grow-1 overflow-auto position-relative"
                  style={{ minHeight: "300px" }} // Minimum height for table area
                >
                  <Table hover className="mb-0">
                    <thead className="bg-light ">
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
                      {paginatedUnits.map((unit) => (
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
                                {userAccountLevel === "inhouse" && (
                                  <Dropdown.Item
                                    onClick={() =>
                                      handleUnitUpdate(
                                        unit.device_imei,
                                        unit.device_name,
                                        unit.simcard_uid,
                                        unit.simcard,
                                        unit.car_make,
                                        unit.car_model,
                                        unit.client_name,
                                        unit.vin_number,
                                        unit.car_type,
                                        unit.client_uid
                                      )
                                    }
                                  >
                                    <FaEdit className="me-2" size={16} />
                                    <span className="fs-6 text ">
                                      Edit Properties
                                    </span>
                                  </Dropdown.Item>
                                )}

                                <Dropdown.Divider />
                                {(unit.hardware === "teltonika" ||
                                  unit.hardware === "xirgo_global") && (
                                  <>
                                    userAccountLevel === "inhouse" && (
                                    <Dropdown.Item
                                      onClick={() =>
                                        handleConfigsProperties(
                                          unit.device_imei,
                                          unit.hardware
                                        )
                                      }
                                    >
                                      <FaCog className="me-1" size={16} />
                                      <span className="fs-6 text">
                                        Edit Device Configs
                                      </span>
                                    </Dropdown.Item>
                                    )
                                    <Dropdown.Divider />
                                  </>
                                )}

                                <Dropdown.Item
                                  onClick={() =>
                                    handleShowDetails(
                                      unit.device_imei,
                                      unit.device_name,
                                      unit.simcard_uid,
                                      unit.simcard,
                                      unit.car_make,
                                      unit.car_model,
                                      unit.client_name,
                                      unit.vin_number,
                                      unit.car_type,
                                      unit.client_uid
                                    )
                                  }
                                >
                                  <FaCloudsmith className="me-1" size={16} />
                                  <span className="fs-6 text  ">
                                    Device Details
                                  </span>
                                </Dropdown.Item>
                                <Dropdown.Divider />
                                {userAccountLevel === "inhouse" && (
                                  <Dropdown.Item
                                    onClick={() =>
                                      blockDeviceAccess(unit.device_imei)
                                    }
                                  >
                                    <FaExpeditedssl
                                      className="me-4"
                                      size={16}
                                    />
                                    <span className="fs-6 text">
                                      Block Access
                                    </span>
                                  </Dropdown.Item>
                                )}
                                <Dropdown.Divider />
                                {userAccountLevel === "inhouse" && (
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
                                )}
                                <Dropdown.Divider />
                                <Dropdown.Item
                                  onClick={() =>
                                    handleManageDeviceEvents(unit.device_imei)
                                  }
                                >
                                  <FaBezierCurve className="me-1" size={16} />
                                  <span className="s-6 text">
                                    Manage Events
                                  </span>
                                </Dropdown.Item>
                                <Dropdown.Divider />
                                <Dropdown.Item
                                  onClick={() =>
                                    handleManageGeofences(unit.device_imei)
                                  }
                                >
                                  <FaBattleNet className="me-1" size={16} />
                                  <span className="s-6 text">
                                    Manage Geozones
                                  </span>
                                </Dropdown.Item>
                                <Dropdown.Divider />
                                {userAccountLevel === "inhouse" && (
                                  <Dropdown.Item
                                    className="text-danger"
                                    onClick={() =>
                                      deleteDevice(unit.device_imei)
                                    }
                                  >
                                    <FaTrash className="me-2" /> Delete
                                  </Dropdown.Item>
                                )}
                              </Dropdown.Menu>
                            </Dropdown>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
                {isloading ? (
                  <div className="d-flex justify-content-center align-items-center py-5">
                    <div className="spinner-grow text-info" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                    <h5>Loading Units...</h5>
                  </div>
                ) : (
                  <Table>...</Table>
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

                {/* Empty State */}
                {paginatedUnits.length === 0 && (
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
        selectedDevice={selectedDevice}
        isModalOpen={isShowEditModal}
        onClose={() => setIsShowEditModal(false)}
      />
      <ManageGeozones
        isModalOpen={isShowManageGeozones}
        onClose={() => setIsShowManageGeozones(false)}
        selectedDevice={selectedDeviceGeo}
      />
      <ManageDeviceEvents
        isModalOpen={isShowDeviceEventsModal}
        onClose={() => setIsShowDeviceEventsModal(false)}
        selectedDevice={selectedEventsDevice}
      />
      <ConfigsProperties
        isModalOpen={isShowConfigsProperties} // This should be controlled by your state
        selectedDevice={selectedConfigDevice}
        hardwareType={hardwareType}
        onClose={() => setIsShowConfigsProperties(false)} // Define your close handler
      />
      <UnitDetails
        isModalOpen={isShowDetailsModal}
        selectedDevice={selectedDevice}
        onClose={() => setIsShowDetailsModal(false)}
      />
    </>
  );
}

export default UnitListing;
