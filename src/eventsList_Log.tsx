import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";

function EventsLog() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const response = await axios.post(
        "https://narvas.3dservices.co.ug/events/getall",
        {
          data: {
            load_level: "ussrx",
            owner_uid: "sentinel", // Replace with actual owner UID
          },
        }
      );

      if (response.data.status === "success") {
        const eventsWithDeviceCount = response.data.data.map((event: any) => ({
          ...event,
          attached_devices_count: event.device_count || 0, // Use device_count from the API response
        }));

        setEvents(eventsWithDeviceCount);
      } else {
        console.error("Failed to fetch events:", response.data.message);
      }
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleEditEvent = (event: any) => {
    setSelectedEvent(event);
    Swal.fire({
      title: "Edit Event",
      html: `
        <form id="edit-event-form">
          <div class="form-group">
            <label>Event Name</label>
            <input type="text" id="edit-event-name" class="form-control" value="${event.event_name}" />
          </div>
          <div class="form-group">
            <label>Event Description</label>
            <input type="text" id="edit-event-description" class="form-control" value="${event.description}" />
          </div>
          <div class="form-group">
            <label>Condition Value</label>
            <input type="text" id="edit-condition-value" class="form-control" value="${event.condition_value}" />
          </div>
          <div class="form-group">
            <label>Alert Emails</label>
            <input type="text" id="edit-alert-emails" class="form-control" value="${event.alert_email}" />
          </div>
          <div class="form-group">
            <label>Alert Phone Numbers</label>
            <input type="text" id="edit-alert-phone-numbers" class="form-control" value="${event.alert_phone_numbers}" />
          </div>
        </form>
      `,
      showCancelButton: true,
      confirmButtonText: "Save",
      preConfirm: () => {
        const updatedEvent = {
          event_name: (
            document.getElementById("edit-event-name") as HTMLInputElement
          ).value,
          description: (
            document.getElementById(
              "edit-event-description"
            ) as HTMLInputElement
          ).value,
          condition_value: (
            document.getElementById("edit-condition-value") as HTMLInputElement
          ).value,
          alert_email: (
            document.getElementById("edit-alert-emails") as HTMLInputElement
          ).value,
          alert_phone_numbers: (
            document.getElementById(
              "edit-alert-phone-numbers"
            ) as HTMLInputElement
          ).value,
        };
        return updatedEvent;
      },
    }).then((result) => {
      if (result.isConfirmed) {
        updateEvent(event.event_uid, result.value);
      }
    });
  };

  const updateEvent = async (eventId: string, updatedEvent: any) => {
    try {
      const response = await axios.post(
        `https://narvas.3dservices.co.ug/events/${eventId}/update`,
        {
          data: updatedEvent,
        }
      );

      if (response.data.status === "success") {
        Swal.fire("Success", "Event updated successfully!", "success");
        fetchEvents(); // Refresh the events list
      } else {
        Swal.fire("Error", response.data.message, "error");
      }
    } catch (error) {
      console.error("Error updating event:", error);
      Swal.fire(
        "Error",
        "An error occurred while updating the event.",
        "error"
      );
    }
  };

  const handleAttachDevices = (eventId: string) => {
    Swal.fire({
      icon: "info",
      title: "Attach Devices",
      text: `Attach devices to event ID: ${eventId}`,
    });
  };

  return (
    <>
      <div className="card-header d-flex align-items-center justify-content-between border-bottom border-light">
        <h4 className="header-title">EVENT LOGS</h4>
      </div>
      <div
        className="table-responsive"
        style={{ maxHeight: "calc(100vh - 200px)", overflowY: "auto" }}
      >
        <table className="table table-hover text-nowrap mb-">
          <thead className="bg-light-subtle">
            <tr>
              <th>Report Logs</th>
              <th>Devices Attached</th>
              <th>Condition Value</th>
              <th>Alert Emails & Phone Numbers</th>
              <th className="text-center" style={{ width: "160px;" }}>
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} className="text-center">
                  Loading Events...
                </td>
              </tr>
            ) : events.length > 0 ? (
              events.map((event, index) => (
                <tr key={index}>
                  <td>{event.event_name}</td>
                  <td>
                    <span className="badge bg-primary">
                      {event.attached_devices_count || 0} Devices
                    </span>
                  </td>
                  <td>{event.condition_value}</td>
                  <td>
                    <ul>
                      {event.alert_email && (
                        <li>
                          <strong>Emails:</strong> {event.alert_email}
                        </li>
                      )}
                      {event.alert_phone_numbers && (
                        <li>
                          <strong>Phone Numbers:</strong>{" "}
                          {event.alert_phone_numbers}
                        </li>
                      )}
                    </ul>
                  </td>
                  <td className="pe-3">
                    <div className="dropdown">
                      <button
                        className="btn btn-soft-primary btn-icon btn-sm rounded-circle dropdown-toggle"
                        type="button"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                      >
                        <i className="ti ti-settings"></i>
                      </button>
                      <ul className="dropdown-menu">
                        <li>
                          <button
                            className="dropdown-item"
                            onClick={() => handleEditEvent(event)}
                          >
                            Edit
                          </button>
                        </li>
                        <li>
                          <button
                            className="dropdown-item"
                            onClick={() => handleAttachDevices(event.event_uid)}
                          >
                            Attach
                          </button>
                        </li>
                      </ul>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="text-center">
                  No events found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default EventsLog;
