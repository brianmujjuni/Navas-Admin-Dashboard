import { Col, Form, Modal, Row, Tab, Tabs } from "react-bootstrap";
import { BsHddNetwork, BsPeople } from "react-icons/bs"; // Import your preferred icons
import SearchableMultiSelect from "../global/SearchableFilter";
import { useEffect, useState } from "react";
import { getClients, getDevicesByClient } from "../../services/ReportsService";
import { toast } from "react-toastify";
import {
  attachDeviceToGroup,
  attachUserToDeviceGroup,
} from "../../services/GroupService";
import { set } from "zod";
import { getUsers } from "../../services/UserService";

interface GroupTabsAttachProps {
  isModalOpen?: boolean;
  groupId?: string;
  onClose?: () => void;
}

export default function GroupTabsAttach({
  isModalOpen,
  onClose,
  groupId,
}: GroupTabsAttachProps) {
  const [selectedClients, setselectedClients] = useState<string[]>([]);
  const [selectedUser, setSelectedUser] = useState<string[]>([]);
  const [client, setClient] = useState([]);
  const [user, setUser] = useState([]);
  const [units, setUnits] = useState<{ value: string; label: string }[]>([]);
  const [selectedUnits, setselectedUnits] = useState<string[]>([]);
  const [isSavingUser, setIsSavingUser] = useState(false);

  const attachDevice = async () => {
    if (!groupId) return toast.error("Group ID is required");
    if (!selectedUnits.length)
      return toast.error("Please select at least one unit");

    try {
      const response = await attachDeviceToGroup(groupId, selectedUnits);
      if (response) {
        toast.success("Devices attached successfully");
        onClose?.();
      } else {
        toast.error("Failed to attach devices");
      }
    } catch (error) {
      toast.error(`${error}`);
    } finally {
      setselectedClients([]);
      setselectedUnits([]);
    }
  };
  const handleAttachUser = async () => {
    if (!selectedClients.length) return toast.error("Please select a client");
    if (!groupId) return toast.error("Group ID is required");

    try {
      const response = await attachUserToDeviceGroup(groupId, selectedUser[0]);
      toast.success("Users attached successfully");
      onClose?.();
    } catch (error) {
      toast.error(`${error}`);
    } finally {
      setselectedClients([]);
      // setselectedUnits([]);
    }
  };
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await getUsers();
        // account_uid
        // account_name
        const data = response.map(
          (user: { account_uid: string; account_name: string }) => ({
            value: user.account_uid,
            label: user.account_name,
          })
        );
        setUser(data);
        // console.log('.......',response);
      } catch (error) {
        toast.error(`${error}`);
      }
    };
    fetchUsers();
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
      if (!selectedClients.length) return setUnits([]);

      try {
        const accountId = selectedClients[0];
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
    };
    fetchDevices();
  }, [selectedClients]);
  return (
    <Modal show={isModalOpen} onHide={onClose} centered size="lg">
      <Modal.Header
        closeButton
        style={{ backgroundColor: "#4b98a0", color: "white" }}
      >
        <Modal.Title>Attach to Group</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Tabs
          defaultActiveKey="devices"
          id="fill-tab-example"
          className="mb-3 custom-tabs"
          variant="pills"
          fill
        >
          <Tab
            eventKey="devices"
            title={
              <span>
                <BsHddNetwork className="me-2" />
                Attach Devices
              </span>
            }
          >
            <Row className="justify-content-center mt-2">
              <Col md={6}>
                <Form.Group controlId="formClientSelect">
                  <Form.Label>Select Client</Form.Label>
                  <SearchableMultiSelect
                    options={client}
                    selectedValues={selectedClients}
                    onChange={setselectedClients}
                    placeholder="Select Clients..."
                    searchPlaceholder="Select Clients..."
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Select Units</Form.Label>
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
          </Tab>
          <Tab
            eventKey="users"
            title={
              <span>
                <BsPeople className="me-2" />
                Attach Users
              </span>
            }
          >
            <Row className="justify-content-center mt-2">
              <Col md={12}>
                <Form.Group controlId="formClientSelect">
                  <Form.Label>Select User</Form.Label>
                  <SearchableMultiSelect
                    options={user}
                    selectedValues={selectedUser}
                    onChange={setSelectedUser}
                    placeholder="Select User..."
                    searchPlaceholder="Select User..."
                  />
                </Form.Group>
              </Col>
            </Row>
          </Tab>
        </Tabs>
      </Modal.Body>
      <Modal.Footer>
        <button className="btn btn-secondary" onClick={onClose}>
          Close
        </button>

        <button className="btn btn-secondary" onClick={() => attachDevice()}>
          Attach Devices
        </button>
        {/* {isSavingUser && ( */}
        <button
          className="btn btn-secondary"
          onClick={() => handleAttachUser()}
        >
          Attach User
        </button>
        {/* )} */}
      </Modal.Footer>
    </Modal>
  );
}
