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
  selectedDevice: string; // Assuming selectedDevice is an object with device details
}
export default function manageDeviceEvents({
  isModalOpen,
  onClose,
  selectedDevice,
}: ManageDeviceEventsProps) {
  const [deviceEvents, setDeviceEvents] = useState<any[]>([]);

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

      if (result.isConfirmed) {
        // Call the delete API here
        // Replace 'yourDetachDeviceFromEventService' with the actual service function
        const response = await detachDeviceFromEvents(selectedDevice,eventId);
        if (response) {
          toast("Device detached successfully", {
            type: "success",
            position: "top-right",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
          });
        }
        // Simulate API call
        // deviceEvents((prev) =>
        // //   prev.filter((event) => event.geozone_uid !== geofenceId)
        // );
      }
    } catch (error) {
      console.error("Error detaching device event:", error);
      Swal.fire({
        title: "Error",
        text:
          error instanceof Error ? error.message : "An unknown error occurred",
        icon: "error",
      });
    }
  }, []);

  useEffect(() => {
    const fetchDeviceEvents = async () => {
      try {
        const response = await getDeviceEvents(selectedDevice);
        if (response) {
          setDeviceEvents(response.data);

          // You can set the fetched events to a state variable if needed
        }
      } catch (error) {}
    };
    fetchDeviceEvents();
  }, [selectedDevice]);
  return (
    <>
      <Modal show={isModalOpen} onHide={onClose} centered size="lg">
        <Modal.Header
          closeButton
          style={{ backgroundColor: "#4b98a0", color: "white" }}
        >
          <Modal.Title>Manage Device Events </Modal.Title>
        </Modal.Header>
        <Modal.Body>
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
                  <div className="p-3 border-bottom b-white">
                    <div className="d-flex justify-content-between align-items-center">
                      <h5 className="mb-0">Device Events List</h5>
                    </div>
                  </div>
                  <div
                    className="flex-grow-1 overflow-auto position-relative"
                    style={{ minHeight: "300px" }}
                  >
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
                            <td className="pe-4  text-end">
                              <Button
                                variant="danger"
                                className="btn btn-soft-danger btn-icon btn-sm rounded-circle"
                                size="sm"
                                onClick={() =>
                                  detachDeviceFromEvent(event.event_id)
                                }
                              >
                                <i className="ti ti-trash"></i>
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </div>
                  {deviceEvents.length === 0 && (
                    <div className="flex-grow-1 d-flex flex-column justify-content-center align-items-center">
                      <FaBoxOpen size={48} className="text-muted mb-3" />
                      <h5>No Devices Events Found</h5>
                      <p className="text-muted mb-4">
                        Start any device Events.
                      </p>
                    </div>
                  )}
                </Card>
              </Col>
            </Row>
          </Col>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
          <button className="btn btn-primary" onClick={() => {}}>
            Save Changes
          </button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
