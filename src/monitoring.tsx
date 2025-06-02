<<<<<<< HEAD
declare global {
  interface Window {
    imbz_hardware: (imei: string) => void;
    restore_imbz: (imei: string) => void;
  }
}
import { useState, useEffect, useRef } from "react";
=======
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

>>>>>>> repo-b/mvpGeofence
import SearchSystem from "./search_system";
import NavigationBar from "./navbar";
import "./assets/dash-assets/css/map.css";
import Header from "./header";
<<<<<<< HEAD
import Preloader from "./uis-basics/preloader";
import Footer from "./footer";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import axios from "axios";
import Swal from "sweetalert2"; // <-- import swal

declare var $: any;

const mapContainerStyle = {
  width: "100%",
  height: "100%",
};

const center = {
  lat: 1.3733,
  lng: 32.2903,
};

const Monitoring = () => {
  const [unitsList, setUnitsList] = useState<
    { value: string; label: string; uuid: string; billing_status: string }[]
  >([]);
  const [canvasLoading, setCanvasLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState(""); // <-- for search

  useEffect(() => {
    getAllConfigured_Units(setUnitsList);
  }, []);

  function getAllConfigured_Units(
    setUnitsList: React.Dispatch<
      React.SetStateAction<
        { value: string; label: string; uuid: string; billing_status: string }[]
      >
    >
  ) {
    let payloadObjt = {
      data: {
        data_level: "inhouse",
        account_uid: "NTI5NjAwODAxMTI2MjIyODA=",
      },
    };
    axios
      .post(
        "https://narvas.3dservices.co.ug/devices/configured/all",
        payloadObjt,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        if (response.data && response.data.status === "success") {
          const unitsData = response.data.data.map((unit: any) => ({
            value: unit.device_imei,
            label: unit.device_name,
            uuid: unit.simcard_uid,
            billing_status: unit.billing_status,
          }));
          setUnitsList(unitsData);
        }
      })
      .catch((error) => {
        setCanvasLoading(false); // stop preloader if error
        Swal.fire({
          icon: "error",
          title: "API Error",
          text: "Failed to fetch units. Please try again.",
        });
        console.error("Error fetching units:", error);
      });
  }

  const mapRef = useRef<google.maps.Map | null>(null);
  const deviceLockRef = useRef<google.maps.Marker | null>(null);
  const eventSourceRef = useRef<EventSource | null>(null);

  function JDTA(
    SSE_DTA: any,
    UnitName: string,
    Hardware: string,
    map: google.maps.Map,
    deviceLockRef: React.MutableRefObject<google.maps.Marker | null>
  ) {
    setCanvasLoading(false); // Hide preloader when data arrives

    const res = JSON.parse(SSE_DTA);
    if (res.status !== "success") {
      setCanvasLoading(false);
      Swal.fire({
        icon: "error",
        title: "Device Not Connected",
        text: "The device is not connected or failed to respond.",
      });
      return;
    }

    const data = res.data;
    const FuelLevel = [
      "No-Data",
      "No_Configuration",
      "Awaiting Data..",
    ].includes(data.fuel_level)
      ? data.fuel_level
      : `${data.fuel_level} Ltrs`;
    const Mileage = ["No-Data", "No_Configuration", "Awaiting Data.."].includes(
      data.mileage
    )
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

    const updateText = (id: string, value: string) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    };

    updateText("device_name", UnitName);
    updateText("singal_status", device_state);
    updateText("signal_strength", signal_strength);
    updateText("satelites", data_connected_satelites);
    updateText("last_sysnc_d", local_system_datestamp);
    updateText("last_sysnc_t", local_system_timestamp);
    updateText("ignition", ignition_state);
    updateText("device_state", motion_state);
    updateText("x_moving_speed", `${speed_log} KM/H`);
    updateText("x_fuel_level", FuelLevel);
    updateText("driverid", driver_id);
    updateText("state_duration", state_duration);
    updateText("mileage", Mileage);
    updateText("cords_x", `${lat}, ${lng}`);
    updateText("cords_x_location", geocoded_location);

    const controlButtons = `
      <div class="row">
        <div class="col d-grid">
          <a class="dropdown-toggle btn btn-primary" onClick="imbz_hardware('${data_device_imei}')">
            Lock
          </a>
        </div>
        <div class="col d-grid">
          <a class="dropdown-toggle btn btn-block btn-primary" onClick="restore_imbz('${data_device_imei}')">
            Restore
          </a>
        </div>
      </div>
    `;
    const controlButtonsContainer = document.getElementById("control_buttons");
    if (controlButtonsContainer)
      controlButtonsContainer.innerHTML = controlButtons;

    // --- Custom marker icon URLs ---
    const markerIcons: Record<string, string> = {
      Moving: "https://narvas.3dservices.co.ug/reports-cdn/MOVING_X.png",
      Parked: "https://narvas.3dservices.co.ug/reports-cdn/PARKED_X.png",
      Idling: "https://narvas.3dservices.co.ug/reports-cdn/IDILING_X.png",
      Default: "https://narvas.3dservices.co.ug/reports-cdn/UNKNOWN_X.png",
    };

    // Normalize motion_state to match your keys
    let markerIconUrl = markerIcons.Default;
    if (motion_state) {
      const state = String(motion_state).toLowerCase().trim();
      if (state.includes("mov")) markerIconUrl = markerIcons.Moving;
      else if (state.includes("park")) markerIconUrl = markerIcons.Parked;
      else if (state.includes("idil")) markerIconUrl = markerIcons.Idling;
    }

    // Remove previous marker
    if (deviceLockRef.current) {
      deviceLockRef.current.setMap(null);
      deviceLockRef.current = null;
    }

    // Create new marker with custom icon from URL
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

  function NarvaStart(url: any, uName: string, Hardware: string) {
    // 1. Stop current stream if any
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
      eventSourceRef.current = null;
    }

    // 2. Remove current marker and reset map
    if (deviceLockRef.current && mapRef.current) {
      deviceLockRef.current.setMap(null);
      deviceLockRef.current = null;
      mapRef.current.setCenter(center);
      mapRef.current.setZoom(7);
    }

    // 3. Start new stream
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

    eventSourceRef.current.onerror = function (event) {
      setCanvasLoading(false);
      if (mapRef.current) {
        mapRef.current.setCenter(center);
        mapRef.current.setZoom(6);
      }

      if (eventSourceRef.current) {
        eventSourceRef.current.close();
        eventSourceRef.current = null;
      }

      $("#choice-properties-mummy").hide();

      Swal.fire({
        icon: "error",
        title: "Device GPRS disconnected",
        text: "The device lost connection to the server.",
      });
      $("#pps_loader").html("");
    };
  }

  // Helper function to get the currently focused device IMEI
  const currentDeviceImeiRef = useRef<string | null>(null);

  // Update this ref in handleUnitClick
  function handleUnitClick(unit: { value: string; label: string }) {
    currentDeviceImeiRef.current = unit.value;

    // 1. Show canvas and preloader
    const el = document.getElementById("offcanvasRight");
    if (el) {
      el.classList.add("show");
      el.setAttribute("aria-hidden", "false");
      el.style.visibility = "visible";
      el.style.display = "block";
    }
    setCanvasLoading(true);

    // 2. Set loading text for all fields
    const elementsToUpdate = [
      "singal_status",
      "signal_strength",
      "satelites",
      "last_sysnc_d",
      "last_sysnc_t",
      "ignition",
      "device_state",
      "state_duration",
      "x_moving_speed",
      "x_fuel_level",
      "driverid",
      "mileage",
      "cords_x",
      "cords_x_location",
    ];

    elementsToUpdate.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        element.innerHTML = "****Loading****";
      }
    });

    // 3. Start new stream (NarvaStart will stop previous, reset map, etc.)
    NarvaStart(
      "https://narvasocket.3dservices.co.ug/data-stream/" +
        unit.value +
        "/x-location",
      unit.label,
      "hardware"
    );
  }

  const getCookie = (name: string) => {
    const cookies = document.cookie.split("; ");
    const cookie = cookies.find((row) => row.startsWith(`${name}=`));
    return cookie ? cookie.substring(name.length + 1) : null;
  };

  // Lock command handler
  window.imbz_hardware = async function (imei: string) {
    const { value: password } = await Swal.fire({
      title: "Enter your password to confirm lock",
      input: "password",
      inputLabel: "Password",
      inputPlaceholder: "Enter your password",
      inputAttributes: {
        autocapitalize: "off",
        autocorrect: "off",
      },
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

    // Optionally, ask for speed if needed
    const { value: moving_speed } = await Swal.fire({
      title: "Enter speed (optional)",
      input: "number",
      inputLabel: "Speed (KM/H)",
      inputPlaceholder: "0",
      inputValue: 0,
      showCancelButton: true,
      confirmButtonText: "Continue",
    });

    // Prepare payload
    const payload = {
      data: {
        command: "block",
        imei_number: imei,
        user_password: password,
        user_authenticating: getCookie("_stl_ggl_ctc"),
        moving_speed: moving_speed || "0",
      },
    };

    // Send request to API
    try {
      const res = await axios.post(
        "https://narvas.3dservices.co.ug/authenticate/command",
        payload,
        { headers: { "Content-Type": "application/json" } }
      );
      if (res.data && res.data.status === "success") {
        Swal.fire(
          "Success",
          res.data.message || "Device locked successfully.",
          "success"
        );
      } else {
        Swal.fire(
          "Error",
          res.data?.message || "Incorrect password or failed to lock.",
          "error"
        );
      }
    } catch (err: any) {
      Swal.fire(
        "Error",
        err?.response?.data?.message || "Failed to send lock command.",
        "error"
      );
    }
  };

  // Restore command handler
  window.restore_imbz = async function (imei: string) {
    const { value: password } = await Swal.fire({
      title: "Restore Device",
      text: "Are you sure you want to restore this device? This will unlock the vehicle.",
      input: "password",
      inputLabel: "Password",
      inputPlaceholder: "Enter your password",
      inputAttributes: {
        autocapitalize: "off",
        autocorrect: "off",
      },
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
        Swal.fire(
          "Success",
          res.data.message || "Device restored successfully.",
          "success"
        );
      } else {
        Swal.fire(
          "Error",
          res.data?.message || "Incorrect password or failed to restore.",
          "error"
        );
      }
    } catch (err: any) {
      Swal.fire(
        "Error",
        err?.response?.data?.message || "Failed to send restore command.",
        "error"
      );
    }
  };

  // Filtered units for search
  const filteredUnits = unitsList.filter((unit) =>
    unit.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <div className="wrapper">
=======
import TheMap from "./map";
import Footer from "./footer";
import { Card, ListGroup } from "react-bootstrap";
import FilterInput from "./components/global/FilterInput";
import {
  FaMapMarkerAlt,
  FaQuestionCircle,
  FaCarAlt,
  FaCaravan,
  FaSearch,
  FaArrowAltCircleRight,
  FaSatellite,
  FaNetworkWired,
  FaTachometerAlt,
  FaBatteryThreeQuarters,
  FaSatelliteDish,
  FaClipboardList,
  FaCommentAlt,
  FaImage,
  FaTerminal,
} from "react-icons/fa";
const Monitoring = () => {
  const handleFilterChange = (filterValue: string) => {
    console.log("Filtering by:", filterValue);
    // Implement your filtering logic here
  };
  const vehicles = [
    { id: 1, name: "Vehicle 1", location: "Location 1" },
    { id: 2, name: "Vehicle 2", location: "Location 2" },
    { id: 3, name: "Vehicle 3", location: "Location 3" },
    { id: 4, name: "Vehicle 4", location: "Location 4" },
    { id: 5, name: "Vehicle 5", location: "Location 5" },
    { id: 5, name: "Vehicle 5", location: "Location 5" },
    { id: 5, name: "Vehicle 5", location: "Location 5" },
    { id: 5, name: "Vehicle 5", location: "Location 5" },
    { id: 5, name: "Vehicle 5", location: "Location 5" },
    { id: 5, name: "Vehicle 5", location: "Location 5" },
    { id: 5, name: "Vehicle 5", location: "Location 5" },
    { id: 5, name: "Vehicle 5", location: "Location 5" },
    { id: 5, name: "Vehicle 5", location: "Location 5" },
    { id: 5, name: "Vehicle 5", location: "Location 5" },
    { id: 5, name: "Vehicle 5", location: "Location 5" },
  ];
  return (
    <>
      <div className="wrapper d-flex flex-column min-vh-100">
>>>>>>> repo-b/mvpGeofence
        <Header />
        <SearchSystem />
        <NavigationBar />

<<<<<<< HEAD
        <div className="page-content">
          <div className="page-container" style={{ position: "relative" }}>
            {/* --- Place the offcanvas here --- */}
            <div
              className="offcanvas offcanvas-end offcanvas-custom-top"
              tabIndex={-1}
              id="offcanvasRight"
              aria-labelledby="offcanvasRightLabel"
              style={{
                position: "fixed",
                right: 0,
                top: 125, // set to your navbar height in px
                height: "calc(100vh - 125px)",
                width: "100%",
                maxWidth: 400,
                zIndex: 1050,
                borderLeft: "1px solid #eee",
                background: "#fff",
                boxShadow: "0 0 20px rgba(0,0,0,0.1)",
                padding: 0,
                display: "block",
              }}
            >
              {/* Preloader overlay */}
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
              <div
                className="offcanvas-header"
                style={{ padding: "24px 24px 0 24px" }}
              >
                <h4 id="offcanvasRightLabel">
                  <span id="device_name">-----------</span>
                </h4>
                <button
                  type="button"
                  className="btn-close text-reset"
                  aria-label="Close"
                  onClick={() => {
                    const el = document.getElementById("offcanvasRight");
                    if (el) {
                      el.classList.remove("show");
                      el.setAttribute("aria-hidden", "true");
                      el.style.visibility = "hidden";
                      el.style.display = "none";
                    }
                    // Also stop the stream when closing
                    if (eventSourceRef.current) {
                      eventSourceRef.current.close();
                      eventSourceRef.current = null;
                    }
                  }}
                ></button>
              </div>
              <div
                className="offcanvas-body"
                style={{
                  padding: "24px",
                  overflowY: "auto",
                  height: "calc(100% - 72px)", // adjust if header height changes
                  position: "relative",
                }}
              >
                <i style={{ fontSize: "24px" }}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="icon icon-tabler icons-tabler-outline icon-tabler-network"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M6 9a6 6 0 1 0 12 0a6 6 0 0 0 -12 0" />
                    <path d="M12 3c1.333 .333 2 2.333 2 6s-.667 5.667 -2 6" />
                    <path d="M12 3c-1.333 .333 -2 2.333 -2 6s.667 5.667 2 6" />
                    <path d="M6 9h12" />
                    <path d="M3 20h7" />
                    <path d="M14 20h7" />
                    <path d="M10 20a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
                    <path d="M12 15v3" />
                  </svg>
                </i>{" "}
                <b>
                  <span style={{ fontSize: "15px" }}>Signal Status</span>
                </b>{" "}
                : <span id="singal_status">-----</span>
                <br />
                <br />
                <i style={{ fontSize: "21px" }}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="icon icon-tabler icons-tabler-outline icon-tabler-rss"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M5 19m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                    <path d="M4 4a16 16 0 0 1 16 16" />
                    <path d="M4 11a9 9 0 0 1 9 9" />
                  </svg>
                </i>{" "}
                <b style={{ fontSize: "15px" }}>Signal Strength</b>:{" "}
                <span id="signal_strength">-----</span>
                <br />
                <br />
                <i style={{ fontSize: "21px" }}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="icon icon-tabler icons-tabler-outline icon-tabler-satellite"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M3.707 6.293l2.586 -2.586a1 1 0 0 1 1.414 0l5.586 5.586a1 1 0 0 1 0 1.414l-2.586 2.586a1 1 0 0 1 -1.414 0l-5.586 -5.586a1 1 0 0 1 0 -1.414z" />
                    <path d="M6 10l-3 3l3 3l3 -3" />
                    <path d="M10 6l3 -3l3 3l-3 3" />
                    <path d="M12 12l1.5 1.5" />
                    <path d="M14.5 17a2.5 2.5 0 0 0 2.5 -2.5" />
                    <path d="M15 21a6 6 0 0 0 6 -6" />
                  </svg>
                </i>{" "}
                <b style={{ fontSize: "15px" }}>Satellites</b>:{" "}
                <span id="satelites">-----</span>
                <br />
                <br />
                <i style={{ fontSize: "21px" }}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="icon icon-tabler icons-tabler-outline icon-tabler-clock"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" />
                    <path d="M12 7v5l3 3" />
                  </svg>
                </i>{" "}
                <b style={{ fontSize: "15px" }}>Last-Sync(D)</b>:{" "}
                <span id="last_sysnc_d">-----</span>
                <br />
                <br />
                <i style={{ fontSize: "21px" }}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="icon icon-tabler icons-tabler-outline icon-tabler-alarm"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M12 13m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
                    <path d="M12 10l0 3l2 0" />
                    <path d="M7 4l-2.75 2" />
                    <path d="M17 4l2.75 2" />
                  </svg>
                </i>{" "}
                <b style={{ fontSize: "15px" }}>Last-Sync(T)</b>:{" "}
                <span id="last_sysnc_t">-----</span>
                <br />
                <br />
                <i style={{ fontSize: "21px" }}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="icon icon-tabler icons-tabler-outline icon-tabler-power"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M7 6a7.75 7.75 0 1 0 10 0" />
                    <path d="M12 4l0 8" />
                  </svg>
                </i>{" "}
                <b style={{ fontSize: "15px" }}>Ignition</b>:{" "}
                <span id="ignition">-----</span>
                <br />
                <br />
                <i style={{ fontSize: "21px" }}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="icon icon-tabler icons-tabler-outline icon-tabler-settings"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065z" />
                    <path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
                  </svg>
                </i>{" "}
                <b style={{ fontSize: "15px" }}>Current State</b>:{" "}
                <span id="device_state">-----</span>
                <br />
                <br />
                <i style={{ fontSize: "21px" }}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="icon icon-tabler icons-tabler-outline icon-tabler-hourglass-empty"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M6 20v-2a6 6 0 1 1 12 0v2a1 1 0 0 1 -1 1h-10a1 1 0 0 1 -1 -1z" />
                    <path d="M6 4v2a6 6 0 1 0 12 0v-2a1 1 0 0 0 -1 -1h-10a1 1 0 0 0 -1 1z" />
                  </svg>
                </i>{" "}
                <b style={{ fontSize: "15px" }}>State Duration</b>:{" "}
                <span id="state_duration">-----</span>
                <br />
                <br />
                <i style={{ fontSize: "21px" }}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="icon icon-tabler icons-tabler-outline icon-tabler-brand-speedtest"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M5.636 19.364a9 9 0 1 1 12.728 0" />
                    <path d="M16 9l-4 4" />
                  </svg>
                </i>{" "}
                <b style={{ fontSize: "15px" }}>Speed</b>:{" "}
                <span id="x_moving_speed">-----</span>
                <br />
                <br />
                <i style={{ fontSize: "21px" }}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="icon icon-tabler icons-tabler-outline icon-tabler-contrast-2"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z" />
                    <path d="M3 19h2.25c3.728 0 6.75 -3.134 6.75 -7s3.022 -7 6.75 -7h2.25" />
                  </svg>
                </i>{" "}
                <b style={{ fontSize: "15px" }}>Fuel Level</b>:{" "}
                <span id="x_fuel_level">-----</span>
                <br />
                <br />
                <i style={{ fontSize: "21px" }}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="icon icon-tabler icons-tabler-outline icon-tabler-user-pin"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0" />
                    <path d="M6 21v-2a4 4 0 0 1 4 -4h2.5" />
                    <path d="M21.121 20.121a3 3 0 1 0 -4.242 0c.418 .419 1.125 1.045 2.121 1.879c1.051 -.89 1.759 -1.516 2.121 -1.879z" />
                    <path d="M19 18v.01" />
                  </svg>
                </i>{" "}
                <b style={{ fontSize: "15px" }}>Driver</b>:{" "}
                <span id="driverid">-----</span>
                <br />
                <br />
                <i style={{ fontSize: "21px" }}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="icon icon-tabler icons-tabler-outline icon-tabler-ruler-measure"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M19.875 12c.621 0 1.125 .512 1.125 1.143v5.714c0 .631 -.504 1.143 -1.125 1.143h-15.875a1 1 0 0 1 -1 -1v-5.857c0 -.631 .504 -1.143 1.125 -1.143h15.75z" />
                    <path d="M9 12v2" />
                    <path d="M6 12v3" />
                    <path d="M12 12v3" />
                    <path d="M18 12v3" />
                    <path d="M15 12v2" />
                    <path d="M3 3v4" />
                    <path d="M3 5h18" />
                    <path d="M21 3v4" />
                  </svg>
                </i>{" "}
                <b style={{ fontSize: "15px" }}>Mileage</b>:{" "}
                <span id="mileage">-----</span>
                <br />
                <br />
                <i style={{ fontSize: "21px" }}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="icon icon-tabler icons-tabler-outline icon-tabler-map-pins"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M10.828 9.828a4 4 0 1 0 -5.656 0l2.828 2.829l2.828 -2.829z" />
                    <path d="M8 7l0 .01" />
                    <path d="M18.828 17.828a4 4 0 1 0 -5.656 0l2.828 2.829l2.828 -2.829z" />
                    <path d="M16 15l0 .01" />
                  </svg>
                </i>{" "}
                <b style={{ fontSize: "15px" }}>Coordinates</b>:{" "}
                <span id="cords_x">-----</span>
                <br />
                <br />
                <i style={{ fontSize: "21px" }}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="icon icon-tabler icons-tabler-outline icon-tabler-map-2"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M12 18.5l-3 -1.5l-6 3v-13l6 -3l6 3l6 -3v7.5" />
                    <path d="M9 4v13" />
                    <path d="M15 7v5.5" />
                    <path d="M21.121 20.121a3 3 0 1 0 -4.242 0c.418 .419 1.125 1.045 2.121 1.879c1.051 -.89 1.759 -1.516 2.121 -1.879z" />
                    <path d="M19 18v.01" />
                  </svg>
                </i>{" "}
                <b style={{ fontSize: "15px" }}>Location</b>:{" "}
                <span id="cords_x_location">-----</span>
                <hr />
                <span id="control_buttons"></span>
              </div>
            </div>
            {/* --- End offcanvas --- */}
            <br></br>
            <div className="row">
              <div className="col-md-4">
                <div className="card">
                  <h5
                    className="card-header bg-dark"
                    style={{ color: "white" }}
                  >
                    Fleet Monitoring
                  </h5>
                  <div className="card-body">
                    <br />
                    <div className="row">
                      <div className="col-md-12">
                        <input
                          type="email"
                          id="example-email"
                          name="example-email"
                          className="form-control"
                          placeholder="Search Unit..."
                          value={searchTerm} // <-- bind value
                          onChange={(e) => setSearchTerm(e.target.value)} // <-- handle change
                        />
                      </div>
                    </div>

                    <br />

                    <div
                      style={{
                        height:
                          window.innerHeight > 900
                            ? "900px"
                            : `${window.innerHeight * 0.8}px`,
                        overflowY: "auto",
                        textAlign: "left",
                      }}
                      className="list-group"
                    >
                      {unitsList.length === 0 ? (
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            height:
                              window.innerHeight > 600
                                ? "600px"
                                : `${window.innerHeight * 0.8}px`,
                          }}
                        >
                          <Preloader />
                        </div>
                      ) : (
                        filteredUnits.map((unit) => (
                          <a
                            key={unit.value}
                            href="#!"
                            onClick={() =>
                              unit.billing_status === "running" &&
                              handleUnitClick(unit)
                            }
                            className={`list-group-item list-group-item-action ${
                              unit.billing_status !== "running"
                                ? "disabled"
                                : ""
                            }`}
                            style={{
                              pointerEvents:
                                unit.billing_status === "running"
                                  ? "auto"
                                  : "none",
                              opacity:
                                unit.billing_status === "running" ? 1 : 0.8,
                            }}
                          >
                            {unit.label}
                          </a>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-8 col-sm-12">
                <LoadScript
                  googleMapsApiKey="AIzaSyC9YFU43z_0g_v_Qc29ulCWpsRdBUK2XAU"
                  onError={() =>
                    console.error("Error loading Google Maps API.")
                  }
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
              </div>
            </div>
          </div>

          <Footer />
        </div>
=======
        {/* The left side card */}
        <Container fluid>
          <Row md={12} className="justify-content-center mt-2">
            <Col>
              <Row>
                <Col>
                  <Card>
                    <Card.Body>
                      <Card.Title>
                        <h4>Fleet Monitoring</h4>
                      </Card.Title>
                      <FilterInput onFilterChange={handleFilterChange} />
                      <br />
                      <Card.Text className="mr-3">
                        <div className="d-flex justify-content-center align-items-center p-3">
                          <FaMapMarkerAlt className="fs-18 me-2" />
                          <FaQuestionCircle className="fs-18 me-2" />
                          <FaCarAlt className="fs-18 me-2" />
                          <FaCaravan className="fs-18 me-2" />
                          <FaSearch className="fs-18 me-2" />
                          <FaArrowAltCircleRight className="fs-18 me-2" />
                          <FaSatellite className="fs-18 me-2" />
                          <FaNetworkWired className="fs-18 me-2" />
                          <FaTachometerAlt className="fs-18 me-2" />
                          <FaBatteryThreeQuarters className="fs-18 me-2" />
                          <FaSatelliteDish className="fs-18 me-2" />
                          <FaClipboardList className="fs-18 me-2" />
                          <FaCommentAlt className="fs-18 me-2" />
                          <FaImage className="fs-18 me-2" />
                          <FaTerminal className="fs-18" />
                        </div>
                      </Card.Text>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
              {/* Veichles list */}
              <Col></Col>
              <Row>
                <Col>
                  <Card className="h-100">
                    <Card.Body className="d-flex flex-column h-100 p-0">
                      <Card.Title className="p-3">
                        <h4 className="mb-0">Vehicles</h4>
                      </Card.Title>

                      <div
                        className="flex-grow-1"
                        style={{ maxHeight: "400px", overflowY: "auto" }}
                      >
                        <ListGroup className="h-100 overflow-auto">
                          {vehicles.map((vehicle) => (
                            <ListGroup.Item
                              key={vehicle.id}
                              className="border-0 border-bottom rounded-0 px-3 py-2"
                            >
                              <div className="d-flex justify-content-between align-items-center">
                                <div className="d-flex align-items-center">
                                  <FaCaravan className="fs-18 me-2" />
                                  <span>{vehicle.name}</span>
                                </div>
                                <div className="d-flex align-items-center">
                                  <div className="d-flex align-items-center">
                                    <FaMapMarkerAlt className="fs-18 me-1" />
                                    <FaQuestionCircle className="fs-18 me-2" />
                                  </div>
                                  <span>{vehicle.location}</span>
                                </div>
                              </div>
                            </ListGroup.Item>
                          ))}
                        </ListGroup>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </Col>
            <Col md={8} className="h-100">
              <Card className="">
                <Card.Body>
                  <TheMap />
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
        <Footer />
>>>>>>> repo-b/mvpGeofence
      </div>
    </>
  );
};

export default Monitoring;
