
import { Button, Modal } from "react-bootstrap";

interface UnitDetailsProps {
  isModalOpen: boolean;
  // selectedDevice: any;
  onClose: () => void;
}
export default function unitDetails({
  isModalOpen,
  onClose,
}: UnitDetailsProps) {
  return (
    <Modal show={isModalOpen} onHide={onClose} centered size="xl">
      <Modal.Header
        closeButton
        style={{ backgroundColor: "#4b98a0", color: "white" }}
      >
        <Modal.Title>Unit Details</Modal.Title>
      </Modal.Header>
      <>
        <Modal.Body>
          <hr />
        </Modal.Body>
        <Modal.Footer className="d-flex justify-content-between">
          <Button variant="primary" onClick={onClose}>
            Close
          </Button>
        </Modal.Footer>
      </>
    </Modal>
  );
}
