import React, { useState, useEffect } from "react";
import SearchSystem from "./search_system";
import NavigationBar from "./navbar";
import Header from "./header";
import EventsLog from "./eventsList_Log";
import Footer from "./footer";
import axios from "axios";
import Swal from "sweetalert2";

const EventsManagement = () => {
  const [eventName, setEventName] = useState("");
  const [eventDescription, setEventDescription] = useState("");
  const [eventCondition, setEventCondition] = useState("default_value");
  const [alertEmails, setAlertEmails] = useState("");
  const [alertPhoneNumbers, setAlertPhoneNumbers] = useState("");
  const [conditionValue, setConditionValue] = useState("");
  const [geozoneList, setGeozoneList] = useState([]);
  const [geozoneConditionValue, setGeozoneConditionValue] = useState("");
  const [geozoneChoice, setGeozoneChoice] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [fuelConditionValue, setFuelConditionValue] = useState("");
  const [ignitionConditionValue, setIgnitionConditionValue] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGeozones();
    fetchEvents();
  }, []);

  const fetchGeozones = async () => {
    try {
      const response = await axios.get(
        "https://narvas.3dservices.co.ug/geozones/centinel-cipher/list/inhouse/load"
      );
      if (response.data.status === "success") {
        setGeozoneList(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching geozones:", error);
    }
  };

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const response = await axios.post(
        "https://narvas.3dservices.co.ug/events/getall",
        {
          data: {
            load_level: "ussrx",
            owner_uid: "sentinel",
          },
        }
      );
      if (response.data.status === "success") {
        const eventsWithDeviceCount = response.data.data.map((event: any) => ({
          ...event,
          attached_devices_count: event.device_count || 0,
        }));
        setEvents(eventsWithDeviceCount);
      }
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (time: string): string => {
    const [hours, minutes] = time.split(":").map(Number);
    const period = hours >= 12 ? "PM" : "AM";
    const formattedHours = hours % 12 || 12; // Convert 24-hour time to 12-hour time
    return `${formattedHours}:${minutes.toString().padStart(2, "0")} ${period}`;
  };

  const createEvent = async () => {
    setIsCreating(true);

    let eventConditionValue = conditionValue;
    if (eventCondition === "geozone") {
      eventConditionValue = geozoneConditionValue;
    } else if (eventCondition === "night_driving") {
      eventConditionValue = `${formatTime(startTime)}-${formatTime(endTime)}`;
    } else if (eventCondition === "fuel") {
      eventConditionValue = fuelConditionValue;
    } else if (eventCondition === "ignition") {
      eventConditionValue = ignitionConditionValue;
    }

    const payload = {
      data: {
        event_name: eventName,
        event_description: eventDescription,
        event_condition: eventCondition,
        alert_email: alertEmails,
        alert_phone_numbers: alertPhoneNumbers,
        alert_channels: eventCondition === "geozone" ? geozoneChoice : [],
        event_condition_value: eventConditionValue,
        event_owner_uid: "sentinel", // Replace with actual owner UID
      },
    };

    try {
      const response = await axios.post(
        "https://narvas.3dservices.co.ug/events/create",
        payload
      );
      if (response.data.status === "success") {
        Swal.fire({
          icon: "success",
          title: "Event Created",
          text: "Event created successfully!",
        });
        resetForm();
        fetchEvents(); // <-- Refresh the events list here!
      } else {
        Swal.fire({
          icon: "error",
          title: "Failed to Create Event",
          text: response.data.message,
        });
      }
    } catch (error) {
      console.error("Error creating event:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "An error occurred while creating the event.",
      });
    } finally {
      setIsCreating(false);
    }
  };

  const resetForm = () => {
    setEventName("");
    setEventDescription("");
    setEventCondition("default_value");
    setAlertEmails("");
    setAlertPhoneNumbers("");
    setConditionValue("");
    setGeozoneConditionValue("");
    setGeozoneChoice("");
    setStartTime("");
    setEndTime("");
    setFuelConditionValue("");
    setIgnitionConditionValue("");
  };

  return (
    <>
      <div className="wrapper">
        <Header />
        <SearchSystem />
        <NavigationBar />

        <div className="page-content">
          <div className="page-container">
            <br />
            <div className="row">
              <div className="col-md-4">
                <div className="card">
                  <div className="card-body">
                    <div className="row">
                      <div className="col-md-5">
                        <h5>
                          <b>Create New Event</b>
                        </h5>
                      </div>
                    </div>
                    <br />
                    <form>
                      <div className="form-group">
                        <label>Event Name</label>
                        <input
                          type="text"
                          className="form-control"
                          value={eventName}
                          onChange={(e) => setEventName(e.target.value)}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label>Event Description</label>
                        <input
                          type="text"
                          className="form-control"
                          value={eventDescription}
                          onChange={(e) => setEventDescription(e.target.value)}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label>Event Condition</label>
                        <select
                          className="form-control"
                          value={eventCondition}
                          onChange={(e) => setEventCondition(e.target.value)}
                        >
                          <option value="default_value">Choose</option>
                          <option value="speed">Speed</option>
                          <option value="ignition">Ignition</option>
                          <option value="fuel">Fuel</option>
                          <option value="night_driving">Night Driving</option>
                          <option value="geozone">Geozone</option>
                        </select>
                      </div>
                      {eventCondition === "geozone" && (
                        <>
                          <div className="form-group">
                            <label>Condition Value</label>
                            <select
                              className="form-control"
                              value={geozoneConditionValue}
                              onChange={(e) =>
                                setGeozoneConditionValue(e.target.value)
                              }
                            >
                              <option value="">Choose</option>
                              <option value="enters_geozone">
                                When Enters Geozone
                              </option>
                              <option value="exits_geozone">
                                When Exits Geozone
                              </option>
                            </select>
                          </div>
                          <div className="form-group">
                            <label>Choose Geozone</label>
                            <select
                              className="form-control"
                              value={geozoneChoice}
                              onChange={(e) => setGeozoneChoice(e.target.value)}
                            >
                              <option value="">Choose Geozone</option>
                              {geozoneList.map((geozone: any) => (
                                <option
                                  key={geozone.geozone_uid}
                                  value={geozone.geozone_uid}
                                >
                                  {geozone.geozone_name}
                                </option>
                              ))}
                            </select>
                          </div>
                        </>
                      )}
                      {eventCondition === "ignition" && (
                        <div className="form-group">
                          <label>Condition Value</label>
                          <select
                            className="form-control"
                            value={ignitionConditionValue}
                            onChange={(e) =>
                              setIgnitionConditionValue(e.target.value)
                            }
                          >
                            <option value="">Choose</option>
                            <option value="on">When Ignition Is ON</option>
                            <option value="off">When Ignition Is OFF</option>
                          </select>
                        </div>
                      )}
                      {eventCondition === "fuel" && (
                        <div className="form-group">
                          <label>Condition Value</label>
                          <select
                            className="form-control"
                            value={fuelConditionValue}
                            onChange={(e) =>
                              setFuelConditionValue(e.target.value)
                            }
                          >
                            <option value="">Choose</option>
                            <option value="refill">On Refill</option>
                            <option value="drains">On Drain</option>
                          </select>
                        </div>
                      )}
                      {eventCondition === "night_driving" && (
                        <div className="form-group">
                          <label>Condition Value</label>
                          <div className="row">
                            <div className="col-md-6">
                              <input
                                type="time"
                                className="form-control"
                                placeholder="Start Time"
                                value={startTime}
                                onChange={(e) => setStartTime(e.target.value)}
                              />
                            </div>
                            <div className="col-md-6">
                              <input
                                type="time"
                                className="form-control"
                                placeholder="End Time"
                                value={endTime}
                                onChange={(e) => setEndTime(e.target.value)}
                              />
                            </div>
                          </div>
                        </div>
                      )}
                      {eventCondition === "speed" && (
                        <div className="form-group">
                          <label>Condition Value</label>
                          <input
                            type="text"
                            className="form-control"
                            value={conditionValue}
                            onChange={(e) => setConditionValue(e.target.value)}
                          />
                        </div>
                      )}
                      <div className="form-group">
                        <label>Alert Emails (comma-separated)</label>
                        <input
                          type="text"
                          className="form-control"
                          value={alertEmails}
                          onChange={(e) => setAlertEmails(e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label>Alert Phone Numbers (comma-separated)</label>
                        <input
                          type="text"
                          className="form-control"
                          value={alertPhoneNumbers}
                          onChange={(e) => setAlertPhoneNumbers(e.target.value)}
                        />
                      </div>
                      <br></br>
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={createEvent}
                        disabled={isCreating}
                      >
                        {isCreating ? "Creating..." : "Create Event"}
                      </button>
                    </form>
                  </div>
                </div>
              </div>

              <div className="col-md-8">
                <div className="card">
                  <div className="card-body">
                    <EventsLog
                      events={events}
                      loading={loading}
                      fetchEvents={fetchEvents}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Footer />
        </div>
      </div>
    </>
  );
};

export default EventsManagement;
