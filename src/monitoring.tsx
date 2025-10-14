import React, { useState, useEffect, useRef } from "react";
import { Container, Row, Col, Card, Form, ListGroup, Button, Offcanvas, Spinner, Alert } from "react-bootstrap";
import { FaNetworkWired, FaRss, FaSatellite, FaClock, FaPowerOff, FaCogs, FaHourglassHalf, FaTachometerAlt, FaGasPump, FaUserTag, FaRuler, FaMapMarkedAlt, FaMap, FaAlarmClock } from "react-icons/fa";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import axios from "axios";
import Swal from "sweetalert2";
import SearchSystem from "./search_system";
import NavigationBar from "./navbar";
import Header from "./header";
import Preloader from "./uis-basics/preloader";
import Footer from "./footer";
import "./assets/dash-assets/css/map.css";

declare global {
  interface Window {
    imbz_hardware: (imei: string) => void;
    restore_imbz: (imei: string) => void;
  }
}

const mapContainerStyle = {
  width: "100%",
  height: "100%",
  minHeight: "400px",
};

const center = {
  lat: 1.3733,
  lng: 32.2903,
};

const Monitoring = () => {
  const [unitsList, setUnitsList] = useState([]);
  const [canvasLoading, setCanvasLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    getAllConfiguredUnits(setUnitsList);
  }, []);

  function getAllConfiguredUnits(setUnitsList) {
    const payloadObjt = {
      data: {
        data_level: getCookie("_stl_ggl_lvx"),
        account_uid: getCookie("_stl_ggl_ctp"),
      },
    };
    setCanvasLoading(true);
    axios
      .post("https://narvas.3dservices.co.ug/devices/configured/all", payloadObjt, {
        headers: { "Content-Type": "application/json" },
      })
      .then((response) => {
        if (response.data && response.data.status === "success") {
          const unitsData = response.data.data.map((unit) => ({
            value: unit.device_imei,
            label: unit.device_name,
            uuid: unit.simcard_uid,
            billing_status: unit.billing_status,
          }));
          setUnitsList(unitsData);
        } else {
          throw new Error("Invalid response from server");
        }
      })
      .catch((error) => {
        setError("Failed to fetch units. Please try again.");
        Swal.fire({
          icon: "error",
          title: "API Error",
          text: "Failed to fetch units. Please try again.",
        });
        console.error("Error fetching units:", error);
      })
      .finally(() => setCanvasLoading(false));
  }

  const mapRef = useRef(null);
  const deviceLockRef = useRef(null);
  const eventSourceRef = useRef(null);

  function JDTA(SSE_DTA, UnitName, Hardware, map, deviceLockRef) {
    setCanvasLoading(false);

    let res;
    try {
      res = JSON.parse(SSE_DTA);
    } catch (error) {
      console.error("Error parsing SSE data:", error);
      Swal.fire({
        icon: "error",
        title: "Data Error",
        text: "Failed to parse device data.",
      });
      return;
    }

    if (res.status === "no_data") {
      setCanvasLoading(false);
      Swal.fire({
        icon: "error",
        title: "Device Offline",
        text: "The device is not sending any data yet",
      });
      if (eventSourceRef.current) {
        eventSourceRef.current.close();
        eventSourceRef.current = null;
      }
      return;
    } else if (res.status === "heartbeat") {
      console.log(`Heartbeat received for ${UnitName}, no map update`);
      return;
    } else if (res.status !== "success") {
      console.warn(`Unexpected status "${res.status}" for ${UnitName}, skipping update`);
      return;
    }

    const data = res.data;
    const FuelLevel = ["No-Data", "No_Configuration", "Awaiting Data.."].includes(data.fuel_level)
      ? data.fuel_level
      : `${data.fuel_level} Ltrs`;
    const Mileage = ["No-Data", "No_Configuration", "Awaiting Data.."].includes(data.mileage)
      ? data.mileage
      : `${data.mileage} KM`;

    const {
      device_state,
      data_connected_satelites,
      local_system_datestamp,
      local_system_timestamp,
      ignition_state,
      motion_state,
      speed_log,
      data_device_imei,
      driver_id,
      data_latitude,
      data_longitude,
      geocoded_location,
      signal_strength,
      state_duration,
    } = data;

    const lat = parseFloat(data_latitude);
    const lng = parseFloat(data_longitude);

    if (isNaN(lat) || isNaN(lng)) {
      setCanvasLoading(false);
      Swal.fire({
        icon: "error",
        title: "Invalid Coordinates",
        text: "Received invalid coordinates from the device.",
      });
      return;
    }

    const updateText = (id, value) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value || "N/A";
    };

    updateText("device_name", UnitName);
    updateText("signal_status", device_state);
    updateText("signal_strength", signal_strength);
    updateText("satellites", data_connected_satelites);
    updateText("last_sync_d", local_system_datestamp);
    updateText("last_sync_t", local_system_timestamp);
    updateText("ignition", ignition_state);
    updateText("device_state", motion_state);
    updateText("x_moving_speed", `${speed_log} KM/H`);
    updateText("x_fuel_level", FuelLevel);
    updateText("driver_id", driver_id);
    updateText("state_duration", state_duration);
    updateText("mileage", Mileage);
    updateText("coords_x", `${lat}, ${lng}`);
    updateText("coords_x_location", geocoded_location);

    const controlButtons = (
      <Row className="g-2">
        <Col xs={6}>
          <Button
            variant="primary"
            className="w-100"
            onClick={() => window.imbz_hardware(data_device_imei)}
          >
            Lock
          </Button>
        </Col>
        <Col xs={6}>
          <Button
            variant="outline-primary"
            className="w-100"
            onClick={() => window.restore_imbz(data_device_imei)}
          >
            Restore
          </Button>
        </Col>
      </Row>
    );

    const controlButtonsContainer = document.getElementById("control_buttons");
    if (controlButtonsContainer) {
      import("react-dom").then((ReactDOM) => {
        ReactDOM.render(controlButtons, controlButtonsContainer);
      });
    }

    const markerIcons = {
      Moving: "https://narvas.3dservices.co.ug/reports-cdn/MOVING_X.png",
      Parked: "https://narvas.3dservices.co.ug/reports-cdn/PARKED_X.png",
      Idling: "https://narvas.3dservices.co.ug/reports-cdn/IDILING_X.png",
      Default: "https://narvas.3dservices.co.ug/reports-cdn/UNKNOWN_X.png",
    };

    let markerIconUrl = markerIcons.Default;
    if (motion_state) {
      const state = String(motion_state).toLowerCase().trim();
      if (state.includes("mov")) markerIconUrl = markerIcons.Moving;
      else if (state.includes("park")) markerIconUrl = markerIcons.Parked;
      else if (state.includes("idil")) markerIconUrl = markerIcons.Idling;
    }

    if (deviceLockRef.current) {
      deviceLockRef.current.setMap(null);
      deviceLockRef.current = null;
    }

    const newMarker = new google.maps.Marker({
      position: { lat, lng },
      map,
      icon: {
        url: markerIconUrl,
        scaledSize: new google.maps.Size(30, 60),
        anchor: new google.maps.Point(20, 20),
      },
    });

    deviceLockRef.current = newMarker;

    const infoWindow = new google.maps.InfoWindow({
      content: `<div style="padding:10px"><span style="font:12px tahoma;">${UnitName} - ${motion_state}</span></div>`,
    });

    newMarker.addListener("click", () => {
      infoWindow.open(map, newMarker);
    });

    map.setCenter({ lat, lng });
    map.setZoom(15);
  }

  function NarvaStart(url, uName, Hardware) {
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
      eventSourceRef.current = null;
    }

    if (deviceLockRef.current && mapRef.current) {
      deviceLockRef.current.setMap(null);
      deviceLockRef.current = null;
      mapRef.current.setCenter(center);
      mapRef.current.setZoom(7);
    }

    eventSourceRef.current = new EventSource(url);

    eventSourceRef.current.onmessage = function (event) {
      if (mapRef.current) {
        JDTA(event.data, uName, Hardware, mapRef.current, deviceLockRef);
      } else {
        setCanvasLoading(false);
        Swal.fire({
          icon: "error",
          title: "Map Error",
          text: "Map not initialized yet.",
        });
      }
    };

    eventSourceRef.current.onerror = function () {
      setCanvasLoading(false);
      if (mapRef.current) {
        mapRef.current.setCenter(center);
        mapRef.current.setZoom(6);
      }

      if (eventSourceRef.current) {
        eventSourceRef.current.close();
        eventSourceRef.current = null;
      }

      Swal.fire({
        icon: "error",
        title: "Device GPRS Disconnected",
        text: "The device lost connection to the server.",
      });
    };
  }

  const currentDeviceImeiRef = useRef(null);

  function handleUnitClick(unit) {
    currentDeviceImeiRef.current = unit.value;

    setCanvasLoading(true);

    const elementsToUpdate = [
      "signal_status",
      "signal_strength",
      "satellites",
      "last_sync_d",
      "last_sync_t",
      "ignition",
      "device_state",
      "state_duration",
      "x_moving_speed",
      "x_fuel_level",
      "driver_id",
      "mileage",
      "coords_x",
      "coords_x_location",
    ];

    elementsToUpdate.forEach((id) => {
      const element = document.getElementById(id);
      if (element) element.innerHTML = "Loading...";
    });

    NarvaStart(
      `https://narvasocket.3dservices.co.ug/data-stream/${unit.value}/x-location`,
      unit.label,
      "hardware"
    );
  }

  const getCookie = (name) => {
    const cookies = document.cookie.split("; ");
    const cookie = cookies.find((row) => row.startsWith(`${name}=`));
    return cookie ? cookie.substring(name.length + 1) : null;
  };

  window.imbz_hardware = async function (imei) {
    const { value: password } = await Swal.fire({
      title: "Enter Password to Confirm Lock",
      input: "password",
      inputLabel: "Password",
      inputPlaceholder: "Enter your password",
      inputAttributes: { autocapitalize: "off", autocorrect: "off" },
      showCancelButton: true,
      confirmButtonText: "Confirm Lock",
      preConfirm: (value) => {
        if (!value) {
          Swal.showValidationMessage("Password is required");
        }
        return value;
      },
    });

    if (!password) return;

    const { value: moving_speed } = await Swal.fire({
      title: "Enter Speed (Optional)",
      input: "number",
      inputLabel: "Speed (KM/H)",
      inputPlaceholder: "0",
      inputValue: 0,
      showCancelButton: true,
      confirmButtonText: "Continue",
    });

    const payload = {
      data: {
        command: "block",
        imei_number: imei,
        user_password: password,
        user_authenticating: getCookie("_stl_ggl_ctc"),
        moving_speed: moving_speed || "0",
      },
    };

    try {
      const res = await axios.post(
        "https://narvas.3dservices.co.ug/authenticate/command",
        payload,
        { headers: { "Content-Type": "application/json" } }
      );
      if (res.data && res.data.status === "success") {
        Swal.fire("Success", res.data.message || "Device locked successfully.", "success");
      } else {
        Swal.fire("Error", res.data?.message || "Incorrect password or failed to lock.", "error");
      }
    } catch (err) {
      Swal.fire("Error", err?.response?.data?.message || "Failed to send lock command.", "error");
    }
  };

  window.restore_imbz = async function (imei) {
    const { value: password } = await Swal.fire({
      title: "Restore Device",
      text: "Are you sure you want to restore this device? This will unlock the vehicle.",
      input: "password",
      inputLabel: "Password",
      inputPlaceholder: "Enter your password",
      inputAttributes: { autocapitalize: "off", autocorrect: "off" },
      showCancelButton: true,
      confirmButtonText: "Confirm Restore",
      preConfirm: (value) => {
        if (!value) {
          Swal.showValidationMessage("Password is required");
        }
        return value;
      },
    });

    if (!password) return;

    const payload = {
      data: {
        command: "restore",
        imei_number: imei,
        user_password: password,
        moving_speed: "0",
        user_authenticating: getCookie("_stl_ggl_ctc"),
      },
    };

    try {
      const res = await axios.post(
        "https://narvas.3dservices.co.ug/authenticate/command",
        payload,
        { headers: { "Content-Type": "application/json" } }
      );
      if (res.data && res.data.status === "success") {
        Swal.fire("Success", res.data.message || "Device restored successfully.", "success");
      } else {
        Swal.fire("Error", res.data?.message || "Incorrect password or failed to restore.", "error");
      }
    } catch (err) {
      Swal.fire("Error", err?.response?.data?.message || "Failed to send restore command.", "error");
    }
  };

  const filteredUnits = unitsList.filter((unit) =>
    unit.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="wrapper">
      <Header />
      <SearchSystem />
      <NavigationBar />
      <Container fluid>
        <Row>
          <Col md={4} className="mb-4">
            <Card>
              <Card.Header className="bg-dark text-white">
                <Card.Title className="mb-0">Fleet Monitoring</Card.Title>
              </Card.Header>
              <Card.Body>
                <Form.Group className="mb-3">
                  <Form.Control
                    type="text"
                    placeholder="Search Unit..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    aria-label="Search units"
                    disabled={canvasLoading}
                  />
                </Form.Group>
                <div
                  style={{
                    maxHeight: window.innerHeight > 900 ? "600px" : `${window.innerHeight * 0.7}px`,
                    overflowY: "auto",
                  }}
                >
                  {canvasLoading && unitsList.length === 0 ? (
                    <div className="d-flex justify-content-center align-items-center" style={{ height: "300px" }}>
                      <Spinner animation="border" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </Spinner>
                    </div>
                  ) : error ? (
                    <Alert variant="danger">{error}</Alert>
                  ) : filteredUnits.length === 0 ? (
                    <div className="text-center py-4">
                      <FaMapMarkedAlt size={48} className="text-muted mb-3" />
                      <p>No units found. Try adjusting your search.</p>
                    </div>
                  ) : (
                    <ListGroup variant="flush">
                      {filteredUnits.map((unit) => (
                        <ListGroup.Item
                          key={unit.value}
                          action
                          onClick={() => unit.billing_status === "running" && handleUnitClick(unit)}
                          disabled={unit.billing_status !== "running" || canvasLoading}
                          className={unit.billing_status !== "running" ? "text-muted" : ""}
                          style={{
                            opacity: unit.billing_status === "running" ? 1 : 0.6,
                          }}
                        >
                          {unit.label}
                        </ListGroup.Item>
                      ))}
                    </ListGroup>
                  )}
                </div>
              </Card.Body>
            </Card>
          </Col>
          <Col md={8} className="mb-4">
            <Card>
              <Card.Body className="p-0" style={{ height: "600px" }}>
                <LoadScript
                  googleMapsApiKey="AIzaSyC9YFU43z_0g_v_Qc29ulCWpsRdBUK2XAU"
                  onError={() => console.error("Error loading Google Maps API.")}
                >
                  <GoogleMap
                    mapContainerStyle={mapContainerStyle}
                    zoom={7}
                    center={center}
                    onLoad={(map) => {
                      mapRef.current = map;
                    }}
                    options={{
                      fullscreenControl: false,
                      gestureHandling: "greedy",
                    }}
                  >
                    <Marker position={center} />
                  </GoogleMap>
                </LoadScript>
              </Card.Body>
            </Card>
          </Col>
        </Row>
        <Offcanvas
          show={false}
          onHide={() => {
            const el = document.getElementById("offcanvasRight");
            if (el) {
              el.classList.remove("show");
              el.setAttribute("aria-hidden", "true");
              el.style.visibility = "hidden";
              el.style.display = "none";
            }
            if (eventSourceRef.current) {
              eventSourceRef.current.close();
              eventSourceRef.current = null;
            }
          }}
          placement="end"
          id="offcanvasRight"
          aria-labelledby="offcanvasRightLabel"
          style={{
            width: "100%",
            maxWidth: "400px",
            top: "125px",
            height: "calc(100vh - 125px)",
            boxShadow: "0 0 20px rgba(0,0,0,0.1)",
          }}
        >
          <Offcanvas.Header>
            <Offcanvas.Title id="offcanvasRightLabel">
              <span id="device_name">Loading...</span>
            </Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>
            {canvasLoading && (
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  background: "rgba(255,255,255,0.85)",
                  zIndex: 2000,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Preloader />
              </div>
            )}
            <div className="mb-3">
              <FaNetworkWired size={20} className="me-2" /> <strong>Signal Status</strong>: <span id="signal_status">Loading...</span>
            </div>
            <div className="mb-3">
              <FaRss size={20} className="me-2" /> <strong>Signal Strength</strong>: <span id="signal_strength">Loading...</span>
            </div>
            <div className="mb-3">
              <FaSatellite size={20} className="me-2" /> <strong>Satellites</strong>: <span id="satellites">Loading...</span>
            </div>
            <div className="mb-3">
              <FaClock size={20} className="me-2" /> <strong>Last Sync (Date)</strong>: <span id="last_sync_d">Loading...</span>
            </div>
            <div className="mb-3">
              <FaAlarmClock size={20} className="me-2" /> <strong>Last Sync (Time)</strong>: <span id="last_sync_t">Loading...</span>
            </div>
            <div className="mb-3">
              <FaPowerOff size={20} className="me-2" /> <strong>Ignition</strong>: <span id="ignition">Loading...</span>
            </div>
            <div className="mb-3">
              <FaCogs size={20} className="me-2" /> <strong>Current State</strong>: <span id="device_state">Loading...</span>
            </div>
            <div className="mb-3">
              <FaHourglassHalf size={20} className="me-2" /> <strong>State Duration</strong>: <span id="state_duration">Loading...</span>
            </div>
            <div className="mb-3">
              <FaTachometerAlt size={20} className="me-2" /> <strong>Speed</strong>: <span id="x_moving_speed">Loading...</span>
            </div>
            <div className="mb-3">
              <FaGasPump size={20} className="me-2" /> <strong>Fuel Level</strong>: <span id="x_fuel_level">Loading...</span>
            </div>
            <div className="mb-3">
              <FaUserTag size={20} className="me-2" /> <strong>Driver</strong>: <span id="driver_id">Loading...</span>
            </div>
            <div className="mb-3">
              <FaRuler size={20} className="me-2" /> <strong>Mileage</strong>: <span id="mileage">Loading...</span>
            </div>
            <div className="mb-3">
              <FaMapMarkedAlt size={20} className="me-2" /> <strong>Coordinates</strong>: <span id="coords_x">Loading...</span>
            </div>
            <div className="mb-3">
              <FaMap size={20} className="me-2" /> <strong>Location</strong>: <span id="coords_x_location">Loading...</span>
            </div>
            <hr />
            <div id="control_buttons"></div>
          </Offcanvas.Body>
        </Offcanvas>
      </Container>
      <Footer />
    </div>
  );
};

export default Monitoring;