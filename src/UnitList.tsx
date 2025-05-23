import { useState, useEffect, useRef, useCallback } from "react";
import axios from "axios";
import Preloader from "./uis-basics/preloader";
import { getUnitsGeofence } from "./services/UnitsService";
import {
  FaBattleNet,
  FaBezierCurve,
  FaCog,
  FaCopyright,
  FaEdit,
  FaEllipsisV,
  FaExpeditedssl,
  FaFingerprint,
} from "react-icons/fa";
import { ListGroup } from "react-bootstrap";
import { FaDeleteLeft } from "react-icons/fa6";

function UnitListing() {
  const [unitsList, setUnitsList] = useState<
    { value: string; label: string }[]
  >([]);
  const [showOptions, setShowOptions] = useState(false);

  const handleShowOptions = () => {
    setShowOptions(!showOptions);
  };

  useEffect(() => {
    getAllConfigured_Units();
  }, []);

  function getAllConfigured_Units() {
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
            value: unit.device_uid,
            label: unit.device_name,
          }));
          setUnitsList(unitsData);
        }
      })
      .catch((error) => {
        console.error("Error fetching units:", error);
      });
  }

  const fetchDevicesGeofences = useCallback(async (deviceId: String) => {
    try {
      const response = await getUnitsGeofence(deviceId);
      if (response) {
        console.log("Devices in geofence:", response);
      }
    } catch (error) {
      console.error("Error fetching devices:", error);
    }
  }, []);

  //getAllConfigured_Units();

  return (
    <>
      <br />
      <div className="row">
        <div className="col-md-8" style={{ marginLeft: "2%" }}>
          <input
            type="text"
            id="search-unit"
            name="search-unit"
            className="form-control"
            placeholder="Search Unit..."
            onChange={(e) => {
              const searchTerm = e.target.value.toLowerCase();
              if (searchTerm === "") {
                setUnitsList([]); // Clear the list temporarily
                setTimeout(() => getAllConfigured_Units(), 500); // Simulate loading delay
              } else {
                setUnitsList((prevUnits) =>
                  prevUnits.filter((unit) =>
                    unit.label.toLowerCase().includes(searchTerm)
                  )
                );
              }
            }}
          />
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
            <div className="" key={index}>
              <a
                key={unit.value || index}
                href="#"
                className="list-group-item list-group-item-action d-flex justify-content-between position-relative shadow "
              >
                {unit.label}{" "}
                <FaEllipsisV onClick={() => handleShowOptions()} size={14} />
              </a>
              {showOptions && (
                <ListGroup
                  className="position-absolute top-100 start-0 mt-1 rounded text-bg-secondary shadow"
                  style={{ zIndex: 1000, minWidth: "100px" }}
                >
                  <ListGroup.Item className="list-group-item-action d-flex justify-content-between">
                    <FaEdit className="me-4" size={16} />
                    <span className="fs-6 text ">Edit Properties</span>
                  </ListGroup.Item>
                  <ListGroup.Item className="list-group-item-action d-flex justify-content-between">
                    <FaCog className="me-1" size={16} />
                    <span className="fs-6 text  ">Configs & Properties</span>
                  </ListGroup.Item>
                  <ListGroup.Item className="list-group-item-action d-flex justify-content-between">
                    <FaExpeditedssl className="me-4" size={16} />
                    <span className="fs-6 text">Block Access</span>
                  </ListGroup.Item>
                  <ListGroup.Item className="list-group-item-action d-flex justify-content-between">
                    <FaFingerprint className="me-4" size={16} />
                    <span className="fs-6 text">Enable Access</span>
                  </ListGroup.Item>
                  <ListGroup.Item className="list-group-item-action d-flex justify-content-between">
                    <FaBezierCurve className="me-1" size={16} />
                    <span className="s-6 text">Manage Events</span>
                  </ListGroup.Item>
                  <ListGroup.Item className="list-group-item-action d-flex justify-content-between">
                    <FaBattleNet className="me-1" size={16} />
                    <span className="s-6 text">Manage Geozones</span>
                  </ListGroup.Item>
                  <ListGroup.Item className="list-group-item-action d-flex justify-content-between">
                    <FaDeleteLeft className="" size={16} />
                    <span className="s-6 text">Delete</span>
                  </ListGroup.Item>
                </ListGroup>
              )}
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default UnitListing;
