import { Modal, Button } from 'react-bootstrap';
import { useState } from 'react';

interface AttachGeofenceDevicesProps {
  geofenceId: string | null;
  isModalOpen: boolean;
  onClose: () => void;
  onSave?: (selectedDevices: string[]) => void; // Optional save handler
}

export default function AttachGeofenceDevices({
  geofenceId,
  isModalOpen,
  onClose,
  onSave,
}: AttachGeofenceDevicesProps) {
  const [selectedDevices, setSelectedDevices] = useState<string[]>([]);

  const handleSave = () => {
    // Implement your save logic here
    if (onSave) {
      onSave(selectedDevices);
    }
    onClose();
  };

  return (
    <div>
      {/* Trigger button - control should be in parent component */}
      <Button
        variant="soft-primary"
        className="btn-icon btn-sm rounded-circle"
        onClick={() => {}}
      >
        <i className="ti ti-download"></i>
      </Button>

      {/* React Bootstrap Modal */}
      <Modal show={isModalOpen} onHide={onClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Attach Devices to Geofence</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {geofenceId ? (
            <p>Select devices to attach to geofence: <strong>{geofenceId}</strong></p>
          ) : (
            <p>No geofence selected</p>
          )}
          
          {/* Device selection UI would go here */}
          <div className="mt-3">
            <p>Device list placeholder - implement your device selection UI</p>
            {/* Example checkbox list:
            {devices.map(device => (
              <Form.Check 
                key={device.id}
                type="checkbox"
                label={device.name}
                checked={selectedDevices.includes(device.id)}
                onChange={() => handleDeviceSelect(device.id)}
              />
            ))}
            */}
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleSave}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}