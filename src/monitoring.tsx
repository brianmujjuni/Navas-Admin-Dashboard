import { useState, useEffect, useRef } from "react";
import SearchSystem from "./search_system";
import NavigationBar from "./navbar";
import "./assets/dash-assets/css/map.css";
import Header from "./header";
import Preloader from "./uis-basics/preloader";
import Footer from "./footer";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import axios from "axios";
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
        console.error("Error fetching units:", error);
      });
  }

  const mapRef = useRef<google.maps.Map | null>(null);
  const deviceLockRef = useRef<google.maps.Marker | null>(null);

  function JDTA(
    SSE_DTA: any,
    UnitName: string,
    Hardware: string,
    map: google.maps.Map,
    deviceLockRef: React.MutableRefObject<google.maps.Marker | null>
  ) {
    const res = JSON.parse(SSE_DTA);
    if (res.status !== "success") {
      alert("Device Not Connected");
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
      console.warn("Invalid coordinates received:", lat, lng);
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
          <a class="dropdown-toggle btn btn-primary" onClick="imbz_${Hardware.toLowerCase()}('${data_device_imei}')">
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

    if (deviceLockRef.current) {
      deviceLockRef.current.setMap(null);
    }

    const markerElement = document.createElement("div");
    markerElement.style.width = "20px";
    markerElement.style.height = "20px";
    markerElement.style.backgroundColor = "red";
    markerElement.style.borderRadius = "50%";

    const newMarker = new google.maps.Marker({
      position: { lat, lng },
      map,
      icon: {
        url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
          markerElement.outerHTML
        )}`,
        scaledSize: new google.maps.Size(20, 20),
        anchor: new google.maps.Point(10, 10),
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

  let eventSource: EventSource | null = null;

  function NarvaStart(url: any, uName: string, Hardware: string) {
    if (eventSource) {
      eventSource.close();
    }

    eventSource = new EventSource(url);

    eventSource.onmessage = function (event) {
      if (mapRef.current) {
        JDTA(event.data, uName, Hardware, mapRef.current, deviceLockRef);
      } else {
        console.warn("Map not initialized yet.");
      }
    };

    eventSource.onerror = function (event) {
      if (mapRef.current) {
        mapRef.current.setCenter(center);
        mapRef.current.setZoom(6);
      }

      if (eventSource) {
        eventSource.close();
      }

      $("#choice-properties-mummy").hide();

      alert("Device GPRS disconnected");
      $("#pps_loader").html("");
    };
  }

  function handleUnitClick(unit: { value: string; label: string }) {
    document.getElementById("offcanvasRight")?.classList.add("show");
    document
      .getElementById("offcanvasRight")
      ?.setAttribute("aria-hidden", "false");
    document
      .getElementById("offcanvasRight")
      ?.setAttribute("style", "visibility: visible;");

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

    NarvaStart(
      "https://narvasocket.3dservices.co.ug/data-stream/" +
        unit.value +
        "/x-location",
      unit.label,
      "hardware"
    );
  }

  return (
    <>
      <div
        className="offcanvas offcanvas-end"
        data-bs-scroll="true"
        data-bs-backdrop="false"
        tabIndex={-1}
        id="offcanvasRight"
        aria-labelledby="offcanvasRightLabel"
      >
        <div className="offcanvas-header">
          <h4 id="offcanvasRightLabel">
            <span id="device_name">-----------</span>
          </h4>
          <button
            type="button"
            className="btn-close text-reset"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body">
          <i style={{ fontSize: "24px" }}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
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
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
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
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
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
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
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
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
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
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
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
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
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
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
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
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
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
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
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
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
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
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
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
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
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
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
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
                  <h5
                    className="card-header bg-dark"
                    style={{ color: "white" }}
                  >
                    Fleet Monitoring
                  </h5>
                  <div className="card-body">
                    <br />
                    <div className="row">
                      <div className="col-md-10">
                        <input
                          type="email"
                          id="example-email"
                          name="example-email"
                          className="form-control"
                          placeholder="Search Unit..."
                        />
                      </div>
                      <div className="col-md-1">
                        <button type="button" className="btn btn-dark btn-icon">
                          <i className="ti ti-dots-vertical fs-18"></i>
                        </button>
                      </div>
                    </div>

                    <br />

                    <div
                      style={{
                        maxHeight: "calc(100vh - 200px)",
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
                            height: "100%",
                          }}
                        >
                          <Preloader />
                        </div>
                      ) : (
                        unitsList.map((unit, index) => (
                          <a
                            key={unit.uuid || index}
                            href="#"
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
                                unit.billing_status === "running" ? 1 : 0.5,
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
                  googleMapsApiKey="AIzaSyCi_02ZC4aH5LpyrTOEKs6Pc2SUPTvoamM"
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
      </div>
    </>
  );
};

export default Monitoring;
