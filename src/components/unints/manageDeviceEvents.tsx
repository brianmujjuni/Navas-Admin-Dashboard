import { useCallback, useEffect, useState } from "react";
import { Button, Card, Col, Modal, Row, Table } from "react-bootstrap";
import {
  detachDeviceFromEvents,
  getDeviceEvents,
} from "../../services/UnitsService";
import { FaBoxOpen } from "react-icons/fa";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

interface ManageDeviceEventsProps {
  isModalOpen: boolean;
  onClose: () => void;
  selectedDevice: string;
}

export default function ManageDeviceEvents({
  isModalOpen,
  onClose,
  selectedDevice,
}: ManageDeviceEventsProps) {
  const [deviceEvents, setDeviceEvents] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchDeviceEvents = useCallback(async () => {
    if (!selectedDevice) return;
    
    try {
      setIsLoading(true);
      const response = await getDeviceEvents(selectedDevice);
      if (response) {
        setDeviceEvents(response.data);
      }
    } catch (error) {
      // toast("Failed to fetch device events", {
      //   type: "error",
      //   position: "top-right",
      // });
      console.error("Error fetching device events:", error);
    } finally {
      setIsLoading(false);
    }
  }, [selectedDevice]);

  const detachDeviceFromEvent = useCallback(async (eventId: string) => {
    try {
      const result = await Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#fcba03",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, detach it!",
      });

      if (result.isConfirmed && selectedDevice) {
        const response = await detachDeviceFromEvents(selectedDevice, eventId);
        if (response) {
          toast("Device detached successfully", {
            type: "success",
            position: "top-right",
          });
          // Update the local state to remove the detached event
          setDeviceEvents(prev => prev.filter(event => event.event_id !== eventId));
        }
      }
    } catch (error) {
      console.error("Error detaching device event:", error);
      Swal.fire({
        title: "Error",
        text: error instanceof Error ? error.message : "An unknown error occurred",
        icon: "error",
      });
    }
  }, [selectedDevice]);

  useEffect(() => {
    fetchDeviceEvents();
  }, [fetchDeviceEvents]);

  return (
    <Modal show={isModalOpen} onHide={onClose} centered size="lg">
      <Modal.Header closeButton style={{ backgroundColor: "#4b98a0", color: "white" }}>
        <Modal.Title>Manage Device Events</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Col
          md={12}
          className="d-flex flex-column"
          style={{
            height: "calc(100vh - [HEADER_HEIGHT])",
            minHeight: "100px",
          }}
        >
          <Row className="flex-grow-1 g-0">
            <Col className="d-flex flex-column h-100">
              <Card className="shadow-sm flex-grow-1 h-100 d-flex flex-column">
                <div className="p-3 border-bottom b-white">
                  <div className="d-flex justify-content-between align-items-center">
                    <h5 className="mb-0">Device Events List</h5>
                  </div>
                </div>
                <div
                  className="flex-grow-1 overflow-auto position-relative"
                  style={{ minHeight: "300px" }}
                >
                  {isLoading ? (
                    <div className="d-flex justify-content-center align-items-center" style={{ height: '100%' }}>
                      <div className="spinner-border" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    </div>
                  ) : (
                    <>
                      <Table hover className="mb-0">
                        <thead className="bg-light sticky-top">
                          <tr>
                            <th className="ps-4 py-3 text-nowrap">Event Name</th>
                            <th className="ps-4 py-3 text-nowrap"></th>
                          </tr>
                        </thead>
                        <tbody>
                          {deviceEvents.map((event) => (
                            <tr key={event.event_id}>
                              <td className="ps-4 py-3 text-nowrap">
                                {event.event_name}
                              </td>
                              <td className="pe-4 text-end">
                                <Button
                                  variant="danger"
                                  className="btn btn-soft-danger btn-icon btn-sm rounded-circle"
                                  size="sm"
                                  onClick={() => detachDeviceFromEvent(event.event_id)}
                                >
                                  <i className="ti ti-trash"></i>
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                      {deviceEvents.length === 0 && !isLoading && (
                        <div className="flex-grow-1 d-flex flex-column justify-content-center align-items-center">
                          <FaBoxOpen size={48} className="text-muted mb-3" />
                          <h5>No Device Events Found</h5>
                          <p className="text-muted mb-4">
                            This device is not attached to any events.
                          </p>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </Card>
            </Col>
          </Row>
        </Col>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
}