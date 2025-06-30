import { Col, Modal, Row, Tab, Tabs } from "react-bootstrap";
import { BsHddNetwork, BsPeople } from "react-icons/bs"; // Import your preferred icons
import SearchableMultiSelect from "../global/SearchableFilter";
import { useEffect, useState } from "react";
import { getClients, getDevicesByClient } from "../../services/ReportsService";
import { toast } from "react-toastify";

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
  const [client, setClient] = useState([]);
  const [units, setUnits] = useState<{ value: string; label: string }[]>([]);
  const [selectedUnits, setselectedUnits] = useState<string[]>([]);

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
                <SearchableMultiSelect
                  options={client}
                  selectedValues={selectedClients}
                  onChange={setselectedClients}
                  placeholder="Select Clients..."
                  searchPlaceholder="Select Clients..."
                />
              </Col>
              <Col md={6}>
                <SearchableMultiSelect
                  options={units}
                  selectedValues={selectedUnits}
                  onChange={setselectedUnits}
                  placeholder="Select Units..."
                  searchPlaceholder="Select Units..."
                />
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
            Tab content for Users
          </Tab>
        </Tabs>
      </Modal.Body>
      <Modal.Footer>
        <button className="btn btn-secondary" onClick={onClose}>
          Close
        </button>
        <button className="btn btn-secondary" onClick={onClose}>
          Save
        </button>
      </Modal.Footer>
    </Modal>
  );
}
