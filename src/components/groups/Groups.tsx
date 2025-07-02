import {
  Button,
  Card,
  Col,
  Container,
  DropdownDivider,
  Form,
  InputGroup,
  Row,
  Table,
} from "react-bootstrap";
import Header from "../../header";
import NavigationBar from "../../navbar";
import SearchSystem from "../../search_system";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  createGroup,
  detachDeviceFromGroup,
  detachUserFromGroup,
  getGroups,
} from "../../services/GroupService";
import { toast } from "react-toastify";
import { FaBoxOpen, FaFilePdf, FaSearch } from "react-icons/fa";
import {
  FiChevronDown,
  FiChevronUp,
  FiGitCommit,
  FiGitMerge,
} from "react-icons/fi";
import GroupTabsAttach from "./GroupTabsAttach";
import { on } from "events";

export default function Groups() {
  const [groupName, setGroupName] = useState("");
  type Group = {
    group_name: string;
    group_uid: string;
    devices: any[]; // Change to any[] to allow for device objects with device_name/device_imei
    users: any[]; // Add users property as an array of user objects
    // Add other properties if needed
  };
  const [unitGroups, setUnitGroups] = useState<Group[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [expandedGroupUid, setExpandedGroupUid] = useState<string | null>(null);

  const [group, setGroup] = useState("");
  const ITEMS_PER_PAGE = 10;

  const handleSelectGroup = useCallback((groupId: string) => {
    setIsModalOpen(true);
    setGroup(groupId);
  }, []);
const toggleGroupExpand = (groupId: string) => {
  setExpandedGroupUid((prev) => (prev === groupId ? null : groupId));
};

  const handleSaveGroup = useCallback(async () => {
    try {
      const response = await createGroup(groupName);
      if (response) {
        toast.success("Group created successfully!");
        // await fetchGroups();
      }
    } catch (error) {
      if (typeof error === "object" && error !== null && "message" in error) {
        toast.error(`Error: ${(error as any).message}`);
      } else {
        toast.error("An unexpected error occurred while creating the group.");
      }
    } finally {
      setGroupName(""); // Clear the input field after saving
      setCurrentPage(1); // Reset to the first page after saving
    }
  }, [groupName]);
  const handleDetachDevice = useCallback(
    async (groupId: string, deviceImei: string) => {
      const response = await detachDeviceFromGroup(groupId, deviceImei);
      if (response) {
        toast.success("Device detached successfully!");
        // Optionally, you can refresh the groups or update the state
        setUnitGroups((prevGroups) =>
          prevGroups.map((group) =>
            group.group_uid === groupId
              ? {
                  ...group,
                  devices: group.devices.filter(
                    (device) => device !== deviceImei
                  ),
                }
              : group
          )
        );
      }
    },
    []
  );
  const handleDetachUser = useCallback(async(userId: string,groupId: string)=>{
    try {
      const response = await detachUserFromGroup(groupId,userId );
      if(response){
        toast.success("User detached successfully!");
        // Optionally, you can refresh the groups or update the state
        setUnitGroups((prevGroups) =>
          prevGroups.map((groupIn) =>
            groupIn.group_uid === group
              ? {
                  ...groupIn,
                  users: groupIn.users.filter(
                    (user) => user.account_uid !== userId
                  ),
                }
              : groupIn
          )
        );
      }
    } catch (error) {
            if (typeof error === "object" && error !== null && "message" in error) {
        toast.error(`Error: ${(error as any).message}`);
      } else {
        toast.error("An unexpected error occurred while creating the group.");
      }
    }
  },[])
  useEffect(() => {
    const fetchGroups = async () => {
      const response = await getGroups();

      // Ensure response?.data is an array of Group objects
      setUnitGroups(response?.data || []);
    };
    fetchGroups();
  }, [groupName]);

  const filterGroups = useMemo(() => {
    return unitGroups.filter((r) =>
      r.group_name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [unitGroups, searchQuery]);

  //handle pagination
  const totalPages = Math.ceil(filterGroups.length / ITEMS_PER_PAGE);
  const paginatedGroups = filterGroups.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );
  return (
    <>
      <div className="wrapper d-flex flex-column min-vh-100">
        <Header />
        <SearchSystem />
        <NavigationBar />
        <Container fluid>
          <h1 className="mt-4">Groups Management</h1>
          <p>Manage your groups here.</p>

          <Row>
            <div className="col-md-6">
              <Card className="shadow-sm">
                <Card.Body className="card-body">
                  <Form.Group as={Row}>
                    <Form.Label column md={3}>
                      <b>Group Name</b>
                    </Form.Label>
                    <Col md={9}>
                      <Form.Control
                        type="text"
                        value={groupName}
                        onChange={(e) => setGroupName(e.target.value)}
                      />
                    </Col>
                    <div className="d-flex justify-content-end">
                      <Button variant="primary" onClick={handleSaveGroup}>
                        Save Group
                      </Button>
                    </div>
                  </Form.Group>
                </Card.Body>
              </Card>
            </div>
            <Col
              md={6}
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
                      <div className="p-3 border-bottom b-white">
                        <div className="d-flex justify-content-between align-items-center">
                          <h5 className="mb-0">Group List</h5>
                          <div className="d-flex align-items-center">
                            <InputGroup
                              className="me-3"
                              style={{ width: "300px" }}
                            >
                              <InputGroup.Text>
                                <FaSearch />
                              </InputGroup.Text>
                              <Form.Control
                                placeholder="Search group..."
                                aria-label="Search group"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                              />
                            </InputGroup>
                          </div>
                        </div>
                      </div>
                      {/* Scrollable Table Container */}
                      <div
                        className="flex-grow-1 overflow-auto position-relative"
                        style={{ minHeight: "300px" }}
                      >
                        <Table
                          hover
                          responsive
                          bordered
                          className="mb-0 table-rounded shadow-sm"
                        >
                          <thead className="bg-light  border-bottom shadow-sm">
                            <tr>
                              <th className="ps-4 py-3 text-nowrap text-dark">
                                Group Name
                              </th>
                              <th className="py-3 text-nowrap text-dark">
                                Actions
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {paginatedGroups.length > 0 &&
                              paginatedGroups.map((group) => (
                                <>
                                  <tr
                                    key={group?.group_uid}
                                    className="align-center text-nowrap "
                                  >
                                    <td className="ps-4 fw-semibold">
                                      {group?.group_name}
                                    </td>
                                    <td>
                                      <div
                                        className="fs-18 rounded-circle shadow p-2 d-inline-flex align-items-center justify-content-center me-2"
                                        style={{
                                          width: "50px",
                                          height: "50px",
                                          backgroundColor:
                                            "rgba(10, 141, 167, 0.1)",
                                        }}
                                        title="Download Report"
                                      >
                                        <FiGitMerge
                                          size={20}
                                          style={{ cursor: "pointer" }}
                                          onClick={() =>
                                            handleSelectGroup(group?.group_uid)
                                          }
                                        />
                                      </div>
                                      <div
                                        className="fs-18 rounded-circle shadow p-2 d-inline-flex align-items-center justify-content-center me-2"
                                        style={{
                                          width: "50px",
                                          height: "50px",
                                          backgroundColor:
                                            "rgba(10, 141, 167, 0.1)",
                                        }}
                                        title="Toggle Details"
                                        onClick={() =>
                                          toggleGroupExpand(group.group_uid)
                                        }
                                      >
                                        {expandedGroupUid ===
                                        group.group_uid ? (
                                          <FiChevronDown
                                            size={20}
                                            style={{ cursor: "pointer" }}
                                          />
                                        ) : (
                                          <FiChevronUp
                                            size={20}
                                            style={{ cursor: "pointer" }}
                                          />
                                        )}
                                      </div>

                                      {expandedGroupUid === group.group_uid && (
                                        <>
                                          <p className="text-muted mt-2">
                                            Devices
                                          </p>
                                          {group?.devices.length > 0 ? (
                                            <ul className="list-unstyled m-2">
                                              {group.devices.map(
                                                (device, idx) => (
                                                  <li
                                                    key={idx}
                                                    className="d-flex align-items-center justify-content-between p-2 mb-2 border rounded bg-light shadow-sm"
                                                  >
                                                    <span>
                                                      {device.device_name}
                                                    </span>
                                                    <FiGitCommit
                                                      size={18}
                                                      className="text-danger"
                                                      style={{
                                                        cursor: "pointer",
                                                      }}
                                                      title="Detach Device"
                                                      onClick={() =>
                                                        handleDetachDevice(
                                                          group.group_uid,
                                                          device.device_imei
                                                        )
                                                      }
                                                      tabIndex={0}
                                                      role="button"
                                                    />
                                                  </li>
                                                )
                                              )}
                                            </ul>
                                          ) : (
                                            <p className="m-2 text-muted">
                                              No devices found.
                                            </p>
                                          )}

                                          <hr className="my-3" />
                                          <p className="text-muted mt-2">
                                            Users
                                          </p>
                                          {group?.users.length > 0 ? (
                                            <ul className="list-unstyled m-2">
                                              {group.users.map((user, idx) => (
                                                <li
                                                  key={idx}
                                                  className="d-flex align-items-center justify-content-between p-2 mb-2 border rounded bg-light shadow-sm"
                                                >
                                                  <span>
                                                    {user.account_fullname}
                                                  </span>
                                                  <FiGitCommit
                                                  onClick={()=>handleDetachUser(user.account_uid,group.group_uid)}
                                                    size={18}
                                                    className="text-danger"
                                                    style={{
                                                      cursor: "pointer",
                                                    }}
                                                    title="User Action"
                                                    tabIndex={0}
                                                    role="button"
                                                  />
                                                </li>
                                              ))}
                                            </ul>
                                          ) : (
                                            <p className="m-2 text-muted">
                                              No users found.
                                            </p>
                                          )}
                                        </>
                                      )}
                                    </td>
                                  </tr>
                                  <hr className="" />
                                </>
                              ))}
                          </tbody>
                        </Table>
                      </div>

                      {paginatedGroups.length === 0 && (
                        <div className="flex-grow-1 d-flex flex-column justify-content-center align-items-center">
                          <FaBoxOpen size={48} className="text-muted mb-3" />
                          <h5>No Groups Found</h5>
                          <p className="text-muted mb-4">
                            Add a new group to get started
                          </p>
                        </div>
                      )}
                      {paginatedGroups.length > 0 && (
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
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </Col>
          </Row>
        </Container>
      </div>
      <GroupTabsAttach
        isModalOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        groupId={group}
      />
    </>
  );
}
