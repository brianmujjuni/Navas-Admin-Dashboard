import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import axios from "axios";
import EventForm from "./EventForm";

// Device type definition
type DeviceType = {
  id: string; // Use device_imei as id
  name: string; // Use device_name
  imei: string; // device_imei
};

// Component props type
type EventType = {
  event_uid: string;
  event_name: string;
  description: string;
  event_condition: string;
  alert_email: string;
  alert_phone_numbers: string;
  event_condition_value: string;
  alert_channels?: string[];
  attached_devices_count?: number;
  // Add other fields as needed
};

function EventsLog({
  events: apiEvents,
  loading,
  fetchEvents,
}: {
  events: EventType[];
  loading: boolean;
  fetchEvents: () => void;
}) {
  const [editingEvent, setEditingEvent] = useState<EventType | null>(null);
  const [showAttachDevices, setShowAttachDevices] = useState(false);
  const [attachedDevices, setAttachedDevices] = useState<string[]>([]);
  const [selectedAvailable, setSelectedAvailable] = useState<string[]>([]);
  const [selectedAttached, setSelectedAttached] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [allDevices, setAllDevices] = useState<DeviceType[]>([]);
  const [attachEventId, setAttachEventId] = useState<string | null>(null);

  // When fetching events, map the fields:
  const events = apiEvents.map((event: any) => ({
    ...event,
    event_condition: event.event_condition ?? "", // or provide a sensible default
    event_condition_value:
      event.event_condition_value ?? event.condition_value ?? "",
    // ...other mappings
  }));

  // Fetch all devices when the modal is opened
  useEffect(() => {
    if (showAttachDevices) {
      axios
        .post(
          "https://narvas.3dservices.co.ug/devices/configured/all",
          {
            data: {
              data_level: "inhouse",
              account_uid: "NTI5NjAwODAxMTI2MjIyODA=",
            },
          },
          { headers: { "Content-Type": "application/json" } }
        )
        .then((response) => {
          if (response.data && response.data.status === "success") {
            setAllDevices(
              response.data.data.map((unit: any) => ({
                id: unit.device_imei,
                name: unit.device_name,
                imei: unit.device_imei,
              }))
            );
          }
        })
        .catch((error) => {
          setAllDevices([]);
          console.error("Error fetching devices:", error);
        });
    }
  }, [showAttachDevices]);

  const handleEditEvent = (event: EventType) => {
    setEditingEvent(event);
  };

  const handleUpdateEvent = async (
    eventId: string,
    updatedEvent: EventType
  ) => {
    try {
      Swal.fire({
        title: "Please wait...",
        text: "Updating event...",
        allowOutsideClick: false,
        allowEscapeKey: false,
        didOpen: () => {
          Swal.showLoading();
        },
      });

      const apiPayload = {
        event_name: updatedEvent.event_name,
        event_description: updatedEvent.description,
        event_condition: updatedEvent.event_condition,
        alert_email: updatedEvent.alert_email,
        alert_channels: ["email", "sms"],
        alert_phone_numbers: updatedEvent.alert_phone_numbers,
        event_condition_value: updatedEvent.event_condition_value,
      };

      const response = await axios.post(
        `https://narvas.3dservices.co.ug/events/${eventId}/update`,
        {
          data: apiPayload,
        }
      );

      Swal.close();

      if (response.data.status === "success") {
        Swal.fire("Success", "Event updated successfully!", "success");
        fetchEvents();
      } else {
        Swal.fire("Error", response.data.message, "error");
      }
    } catch (error) {
      Swal.close();
      console.error("Error updating event:", error);
      Swal.fire(
        "Error",
        "An error occurred while updating the event.",
        "error"
      );
    }
    setEditingEvent(null);
  };

  const handleAttachDevices = (eventId: string) => {
    setAttachEventId(eventId);
    setShowAttachDevices(true);
  };

  const handleSaveDevices = (deviceIds: string[]) => {
    setAttachedDevices(deviceIds);
    setShowAttachDevices(false);
    Swal.fire("Success", "Devices attached successfully!", "success");
  };

  // Move selected from available to attached
  const handleAddSelected = () => {
    setAttachedDevices((prev) => [
      ...prev,
      ...selectedAvailable.filter((id) => !prev.includes(id)),
    ]);
    setSelectedAvailable([]);
  };

  // Move selected from attached to available
  const handleRemoveSelected = () => {
    setAttachedDevices((prev) =>
      prev.filter((id) => !selectedAttached.includes(id))
    );
    setSelectedAttached([]);
  };

  // Move all available to attached
  const handleAddAll = () => {
    const availableIds = allDevices
      .filter(
        (d) =>
          !attachedDevices.includes(d.id) &&
          d.name.toLowerCase().includes(search.toLowerCase())
      )
      .map((d) => d.id);
    setAttachedDevices((prev) => [
      ...prev,
      ...availableIds.filter((id) => !prev.includes(id)),
    ]);
    setSelectedAvailable([]);
  };

  // Remove all from attached
  const handleRemoveAll = () => {
    setAttachedDevices([]);
    setSelectedAttached([]);
  };

  // Save attached devices to localStorage and show success
  const handleAttach = async () => {
    const deviceImeis = attachedDevices;
    if (!attachEventId) return;
    try {
      Swal.fire({
        title: "Please wait...",
        text: "Attaching devices...",
        allowOutsideClick: false,
        allowEscapeKey: false,
        didOpen: () => {
          Swal.showLoading();
        },
      });

      const response = await axios.post(
        `https://narvas.3dservices.co.ug/devices/events/${attachEventId}/attach`,
        {
          data: {
            device_list: deviceImeis,
          },
        }
      );

      Swal.close();

      if (response.data.status === "success") {
        Swal.fire("Success", "Devices attached successfully!", "success");
        fetchEvents();
      } else {
        Swal.fire("Error", response.data.message, "error");
      }
    } catch (error) {
      Swal.close();
      console.error("Error attaching devices:", error);
      Swal.fire(
        "Error",
        "An error occurred while attaching the devices.",
        "error"
      );
    }
    setShowAttachDevices(false);
  };

  // On open, load from localStorage if present
  React.useEffect(() => {
    if (showAttachDevices) {
      const stored = localStorage.getItem("attachedDevices");
      if (stored) setAttachedDevices(JSON.parse(stored));
    }
  }, [showAttachDevices]);

  return (
    <>
      <div className="card-header d-flex align-items-center justify-content-between border-bottom border-light">
        <h4 className="header-title">EVENTS CONSOLE</h4>
      </div>
      <div
        className="table-responsive"
        style={{ maxHeight: "calc(100vh - 200px)", overflowY: "auto" }}
      >
        <table className="table table-hover text-nowrap mb-">
          <thead className="bg-light-subtle">
            <tr>
              <th>Event Name</th>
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
              events.map((event: EventType, index: number) => (
                <tr key={index}>
                  <td>{event.event_name}</td>
                  <td>
                    <span className="badge bg-primary">
                      {event.attached_devices_count || 0} Devices
                    </span>
                  </td>
                  <td>{event.event_condition_value}</td>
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
      {editingEvent && (
        <div
          className="modal show d-block"
          tabIndex={-1}
          style={{ background: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content p-3">
              <h5>Edit Event</h5>
              <EventForm
                initialData={editingEvent}
                onSubmit={(data) =>
                  handleUpdateEvent(editingEvent.event_uid, {
                    ...data,
                    event_uid: editingEvent.event_uid,
                  })
                }
                onCancel={() => setEditingEvent(null)}
              />
            </div>
          </div>
        </div>
      )}
      {showAttachDevices && (
        <div
          className="modal show d-block"
          tabIndex={-1}
          style={{ background: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-lg">
            <div className="modal-content p-3">
              <div className="modal-header">
                <h5 className="modal-title">Attach Devices</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowAttachDevices(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row mb-3">
                  <div className="col">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>
                </div>
                <div className="row">
                  {/* Available Devices */}
                  <div className="col-4">
                    <h5>
                      <strong>Available Devices</strong>
                    </h5>
                    <div className="device-list">
                      {allDevices
                        .filter(
                          (device) =>
                            !attachedDevices.includes(device.id) &&
                            device.name
                              .toLowerCase()
                              .includes(search.toLowerCase())
                        )
                        .map((device) => (
                          <div
                            key={device.id}
                            className={`device-item${
                              selectedAvailable.includes(device.id)
                                ? " selected"
                                : ""
                            }`}
                            onClick={() =>
                              setSelectedAvailable((prev) =>
                                prev.includes(device.id)
                                  ? prev.filter((id) => id !== device.id)
                                  : [...prev, device.id]
                              )
                            }
                          >
                            {device.name}
                          </div>
                        ))}
                    </div>
                  </div>
                  {/* Buttons */}
                  <div className="col-4 d-flex flex-column align-items-center justify-content-center gap-2">
                    <button
                      className="btn btn-light w-75"
                      onClick={handleAddAll}
                    >
                      Add All
                    </button>
                    <button
                      className="btn btn-light w-75"
                      onClick={handleAddSelected}
                    >
                      Add
                    </button>
                    <button
                      className="btn btn-light w-75"
                      onClick={handleRemoveSelected}
                    >
                      Remove
                    </button>
                    <button
                      className="btn btn-light w-75"
                      onClick={handleRemoveAll}
                    >
                      Remove All
                    </button>
                  </div>
                  {/* Attached Devices */}
                  <div className="col-4">
                    <h5>
                      <strong>Devices Attached</strong>
                    </h5>
                    <div className="device-list">
                      {allDevices
                        .filter((device) => attachedDevices.includes(device.id))
                        .map((device) => (
                          <div
                            key={device.id}
                            className={`device-item${
                              selectedAttached.includes(device.id)
                                ? " selected"
                                : ""
                            }`}
                            onClick={() =>
                              setSelectedAttached((prev) =>
                                prev.includes(device.id)
                                  ? prev.filter((id) => id !== device.id)
                                  : [...prev, device.id]
                              )
                            }
                          >
                            {device.name}
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowAttachDevices(false)}
                >
                  Cancel
                </button>
                <button className="btn btn-primary" onClick={handleAttach}>
                  Attach
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Device Manager Modal Styles */}
      <style>
        {`
        .device-list {
          min-height: 300px;
          border: 1px solid #ddd;
          border-radius: 5px;
          padding: 10px;
          overflow-y: auto;
        }
        .device-item {
          padding: 5px 10px;
          cursor: pointer;
        }
        .device-item:hover {
          background-color: #f0f0f0;
        }
        .selected {
          background-color: #cce5ff !important;
        }
      `}
      </style>
    </>
  );
}

export default EventsLog;
