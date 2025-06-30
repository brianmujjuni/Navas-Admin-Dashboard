import { Modal, Tab, Tabs } from "react-bootstrap";
import { BsHddNetwork, BsPeople } from "react-icons/bs"; // Import your preferred icons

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
            Tab content for Devices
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
