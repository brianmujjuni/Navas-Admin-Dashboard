import React, { useState, useEffect } from "react";
import axios from "axios";

type GeozoneType = {
  geozone_uid: string;
  geozone_name: string;
};

type EventType = {
  event_uid?: string;
  event_name: string;
  description: string;
  event_condition: string;
  alert_email: string;
  alert_phone_numbers: string;
  event_condition_value: string;
  alert_channels?: string[];
};

type Props = {
  initialData: EventType;
  onSubmit: (data: EventType) => void;
  onCancel: () => void;
};

const EventForm: React.FC<Props> = ({ initialData, onSubmit, onCancel }) => {
  const isEditing = !!initialData.event_uid;

  const [eventName, setEventName] = useState(initialData.event_name || "");
  const [eventDescription, setEventDescription] = useState(
    initialData.description || ""
  );
  const [eventCondition, setEventCondition] = useState("default_value");
  const [alertEmails, setAlertEmails] = useState(initialData.alert_email || "");
  const [alertPhoneNumbers, setAlertPhoneNumbers] = useState(
    initialData.alert_phone_numbers || ""
  );

  // Condition-specific state
  const [conditionValue, setConditionValue] = useState("");
  const [fuelConditionValue, setFuelConditionValue] = useState("");
  const [ignitionConditionValue, setIgnitionConditionValue] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [geozoneConditionValue, setGeozoneConditionValue] = useState("");
  const [geozoneChoice, setGeozoneChoice] = useState("");
  const [geozoneList, setGeozoneList] = useState<GeozoneType[]>([]);

  // Add hidden state for event_condition and event_condition_value
  const [hiddenEventCondition, setHiddenEventCondition] = useState(
    initialData.event_condition || "default_value"
  );
  const [hiddenConditionValue, setHiddenConditionValue] = useState(
    initialData.event_condition_value || ""
  );

  // Prefill all values once on mount
  useEffect(() => {
    if (isEditing) {
      const condition = initialData.event_condition || "default_value";
      setEventCondition(condition);

      switch (condition) {
        case "geozone":
          setGeozoneConditionValue(initialData.event_condition_value || "");
          setGeozoneChoice(initialData.alert_channels?.[0] || "");
          break;
        case "night_driving": {
          const [start, end] = (initialData.event_condition_value || "")
            .split("-")
            .map((s) => s.trim());
          setStartTime(start || "");
          setEndTime(end || "");
          break;
        }
        case "fuel":
          setFuelConditionValue(initialData.event_condition_value || "");
          break;
        case "ignition":
          setIgnitionConditionValue(initialData.event_condition_value || "");
          break;
        case "speed":
          setConditionValue(initialData.event_condition_value || "");
          break;
        default:
          setConditionValue("");
          setFuelConditionValue("");
          setIgnitionConditionValue("");
          setStartTime("");
          setEndTime("");
          setGeozoneConditionValue("");
          setGeozoneChoice("");
      }
      setEventName(initialData.event_name || "");
      setEventDescription(initialData.description || "");
      setAlertEmails(initialData.alert_email || "");
      setAlertPhoneNumbers(initialData.alert_phone_numbers || "");
    }
  }, [initialData]);

  // Sync hidden fields with API values when event loads
  useEffect(() => {
    setHiddenEventCondition(initialData.event_condition || "default_value");
    setHiddenConditionValue(initialData.event_condition_value || "");
  }, [initialData]);

  // Load geozones when "geozone" is selected
  useEffect(() => {
    if (eventCondition === "geozone") {
      axios
        .get(
          "https://narvas.3dservices.co.ug/geozones/centinel-cipher/list/inhouse/load"
        )
        .then((response) => {
          if (response.data.status === "success") {
            setGeozoneList(response.data.data);
          }
        })
        .catch(() => setGeozoneList([]));
    }
  }, [eventCondition]);

  const formatTime = (time: string): string => {
    if (!time) return "";
    const [hours, minutes] = time.split(":").map(Number);
    const period = hours >= 12 ? "PM" : "AM";
    const formattedHours = hours % 12 || 12;
    return `${formattedHours}:${minutes.toString().padStart(2, "0")} ${period}`;
  };

  // Update hidden fields when user changes Event Condition
  const handleEventConditionChange = (value: string) => {
    setEventCondition(value);
    setHiddenEventCondition(value);
    setConditionValue("");
    setFuelConditionValue("");
    setIgnitionConditionValue("");
    setStartTime("");
    setEndTime("");
    setGeozoneConditionValue("");
    setGeozoneChoice("");
    setHiddenConditionValue(""); // Reset condition value
  };

  // Update hiddenConditionValue whenever any condition value changes
  useEffect(() => {
    let value = "";
    if (eventCondition === "geozone") {
      value = geozoneConditionValue;
    } else if (eventCondition === "night_driving") {
      value = `${startTime}-${endTime}`;
    } else if (eventCondition === "fuel") {
      value = fuelConditionValue;
    } else if (eventCondition === "ignition") {
      value = ignitionConditionValue;
    } else if (eventCondition === "speed") {
      value = conditionValue;
    }
    setHiddenConditionValue(value || initialData.event_condition_value || "");
    // The last fallback ensures the API value is used if nothing is changed
    // eslint-disable-next-line
  }, [
    eventCondition,
    geozoneConditionValue,
    startTime,
    endTime,
    fuelConditionValue,
    ignitionConditionValue,
    conditionValue,
    initialData.event_condition_value,
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let alert_channels: string[] = [];
    if (eventCondition === "geozone") {
      alert_channels = geozoneChoice ? [geozoneChoice] : [];
    }

    onSubmit({
      event_uid: initialData.event_uid,
      event_name: eventName,
      description: eventDescription,
      event_condition: hiddenEventCondition,
      alert_email: alertEmails,
      alert_phone_numbers: alertPhoneNumbers,
      event_condition_value: hiddenConditionValue,
      alert_channels,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group mb-2">
        <label>Event Name</label>
        <input
          type="text"
          className="form-control"
          value={eventName}
          onChange={(e) => setEventName(e.target.value)}
          required
        />
      </div>
      <div className="form-group mb-2">
        <label>Event Description</label>
        <input
          type="text"
          className="form-control"
          value={eventDescription}
          onChange={(e) => setEventDescription(e.target.value)}
          required
        />
      </div>
      <div className="form-group mb-2">
        <label>Event Condition</label>
        <select
          className="form-control"
          value={eventCondition}
          onChange={(e) => handleEventConditionChange(e.target.value)}
          required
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
          <div className="form-group mb-2">
            <label>Condition Value</label>
            <select
              className="form-control"
              value={geozoneConditionValue}
              onChange={(e) => setGeozoneConditionValue(e.target.value)}
            >
              <option value="">Choose</option>
              <option value="enters_geozone">When Enters Geozone</option>
              <option value="exits_geozone">When Exits Geozone</option>
            </select>
          </div>
          <div className="form-group mb-2">
            <label>Choose Geozone</label>
            <select
              className="form-control"
              value={geozoneChoice}
              onChange={(e) => setGeozoneChoice(e.target.value)}
            >
              <option value="">Choose Geozone</option>
              {geozoneList.map((g) => (
                <option key={g.geozone_uid} value={g.geozone_uid}>
                  {g.geozone_name}
                </option>
              ))}
            </select>
          </div>
        </>
      )}

      {eventCondition === "ignition" && (
        <div className="form-group mb-2">
          <label>Condition Value</label>
          <select
            className="form-control"
            value={ignitionConditionValue}
            onChange={(e) => setIgnitionConditionValue(e.target.value)}
          >
            <option value="">Choose</option>
            <option value="on">When Ignition Is ON</option>
            <option value="off">When Ignition Is OFF</option>
          </select>
        </div>
      )}

      {eventCondition === "fuel" && (
        <div className="form-group mb-2">
          <label>Condition Value</label>
          <select
            className="form-control"
            value={fuelConditionValue}
            onChange={(e) => setFuelConditionValue(e.target.value)}
          >
            <option value="">Choose</option>
            <option value="refill">On Refill</option>
            <option value="drains">On Drain</option>
          </select>
        </div>
      )}

      {eventCondition === "night_driving" && (
        <div className="form-group mb-2">
          <label>Condition Value</label>
          <div className="row">
            <div className="col-md-6">
              <input
                type="time"
                className="form-control"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
              />
            </div>
            <div className="col-md-6">
              <input
                type="time"
                className="form-control"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
              />
            </div>
          </div>
        </div>
      )}

      {eventCondition === "speed" && (
        <div className="form-group mb-2">
          <label>Condition Value</label>
          <input
            type="text"
            className="form-control"
            value={conditionValue}
            onChange={(e) => setConditionValue(e.target.value)}
          />
        </div>
      )}

      <div className="form-group mb-2">
        <label>Alert Emails (comma-separated)</label>
        <input
          type="text"
          className="form-control"
          value={alertEmails}
          onChange={(e) => setAlertEmails(e.target.value)}
        />
      </div>
      <div className="form-group mb-2">
        <label>Alert Phone Numbers (comma-separated)</label>
        <input
          type="text"
          className="form-control"
          value={alertPhoneNumbers}
          onChange={(e) => setAlertPhoneNumbers(e.target.value)}
        />
      </div>

      <input
        type="hidden"
        name="event_condition"
        value={hiddenEventCondition}
      />
      <input
        type="hidden"
        name="event_condition_value"
        value={hiddenConditionValue}
      />

      <div className="d-flex justify-content-end gap-2 mt-3">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          Save
        </button>
      </div>
    </form>
  );
};

export default EventForm;
