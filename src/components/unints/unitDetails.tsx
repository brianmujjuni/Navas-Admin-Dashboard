import { Button, Modal } from "react-bootstrap";
import {
  FaCar,
  FaSimCard,
  FaMicrochip,
  FaMobileAlt,
  FaShieldAlt,
  FaUser,
  FaInfoCircle,
} from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import styled from "styled-components";

interface UnitDetailsProps {
  isModalOpen: boolean;
  selectedDevice: any;
  onClose: () => void;
}

const DetailRow = styled.div`
  display: flex;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;

  &:last-child {
    border-bottom: none;
  }
`;

const DetailLabel = styled.span`
  font-weight: 500;
  color: #666;
  min-width: 140px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const DetailValue = styled.span`
  font-weight: 600;
  color: #333;
`;

const SectionTitle = styled.h5`
  color: #4b98a0;
  margin-top: 20px;
  margin-bottom: 15px;
  font-weight: 600;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 1.5rem;
  color: white;
  opacity: 0.7;
  transition: opacity 0.2s;

  &:hover {
    opacity: 1;
  }
`;

export default function UnitDetails({
  isModalOpen,
  selectedDevice,
  onClose,
}: UnitDetailsProps) {
  return (
    <Modal
      show={isModalOpen}
      onHide={onClose}
      centered
      size="lg"
      backdrop="static"
    >
      <Modal.Header
        style={{
          backgroundColor: "#4b98a0",
          color: "white",
          borderBottom: "none",
          padding: "1rem 1.5rem",
        }}
      >
        <Modal.Title style={{ fontSize: "1.25rem", fontWeight: 600 }}>
          Device Details
        </Modal.Title>
        <CloseButton onClick={onClose}>
          <IoMdClose />
        </CloseButton>
      </Modal.Header>

      <Modal.Body style={{ padding: "1.5rem" }}>
        {/* Basic Information Section */}
        <SectionTitle>
          <FaInfoCircle style={{ marginRight: "8px" }} />
          Basic Information
        </SectionTitle>

        <DetailRow>
          <DetailLabel>
            <FaCar /> Device Name
          </DetailLabel>
          <DetailValue>{selectedDevice.device_name || "N/A"}</DetailValue>
        </DetailRow>

        <DetailRow>
          <DetailLabel>
            <FaCar /> Vehicle
          </DetailLabel>
          <DetailValue>
            {selectedDevice.car_make || "N/A"} {selectedDevice.car_model || ""}
          </DetailValue>
        </DetailRow>

        <DetailRow>
          <DetailLabel>
            <FaShieldAlt /> VIN Number
          </DetailLabel>
          <DetailValue>{selectedDevice.vin_number || "N/A"}</DetailValue>
        </DetailRow>

        {/* Device Information Section */}
        <SectionTitle>
          <FaMobileAlt style={{ marginRight: "8px" }} />
          Device Information
        </SectionTitle>

        <DetailRow>
          <DetailLabel>
            <FaMicrochip /> Hardware
          </DetailLabel>
          <DetailValue>{selectedDevice.hardware || "N/A"}</DetailValue>
        </DetailRow>

        <DetailRow>
          <DetailLabel>
            <FaMobileAlt /> IMEI
          </DetailLabel>
          <DetailValue>{selectedDevice.device_imei || "N/A"}</DetailValue>
        </DetailRow>

        <DetailRow>
          <DetailLabel>
            <FaMicrochip /> Hardware Model
          </DetailLabel>
          <DetailValue>{selectedDevice.hardware_model || "N/A"}</DetailValue>
        </DetailRow>

        <DetailRow>
          <DetailLabel>
            <FaMobileAlt /> Device Type
          </DetailLabel>
          <DetailValue>{selectedDevice.car_type || "N/A"}</DetailValue>
        </DetailRow>

        {/* Connectivity Section */}
        <SectionTitle>
          <FaSimCard style={{ marginRight: "8px" }} />
          Connectivity
        </SectionTitle>

        <DetailRow>
          <DetailLabel>
            <FaSimCard /> SIM Card
          </DetailLabel>
          <DetailValue>{selectedDevice.current_simcard || "N/A"}</DetailValue>
        </DetailRow>

        <DetailRow>
          <DetailLabel>
            <FaSimCard /> Subscription
          </DetailLabel>
          <DetailValue>{selectedDevice.subscription || "N/A"}</DetailValue>
        </DetailRow>

        {/* Status Section */}
        <SectionTitle>
          <FaUser style={{ marginRight: "8px" }} />
          Status & Ownership
        </SectionTitle>

        <DetailRow>
          <DetailLabel>
            <FaInfoCircle /> Device Status
          </DetailLabel>
          <DetailValue>
            <span
              style={{
                color:
                  selectedDevice.device_status === "Active"
                    ? "#28a745"
                    : "#dc3545",
                fontWeight: 600,
              }}
            >
              {selectedDevice.device_status || "N/A"}
            </span>
          </DetailValue>
        </DetailRow>

        <DetailRow>
          <DetailLabel>
            <FaUser /> Client Name
          </DetailLabel>
          <DetailValue>{selectedDevice.client || "N/A"}</DetailValue>
        </DetailRow>
      </Modal.Body>

      <Modal.Footer
        style={{
          borderTop: "none",
          padding: "1rem 1.5rem",
          justifyContent: "flex-end",
        }}
      >
        <Button
          variant="outline-primary "
          onClick={onClose}
          style={{
            padding: "8px 16px",
            borderRadius: "6px",
            border: "1px solid #ddd",
            fontWeight: 500,
          }}
        >
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
