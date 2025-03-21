import { useState, useEffect, useRef } from "react";
import axios from "axios";
import Preloader from "./uis-basics/preloader";

function UnitListing() {
  const [unitsList, setUnitsList] = useState<
    { value: string; label: string }[]
  >([]);

  useEffect(() => {
    getAllConfigured_Units(setUnitsList);
  }, []);

  function getAllConfigured_Units(
    setUnitsList: React.Dispatch<
      React.SetStateAction<{ value: string; label: string }[]>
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

  // Move this export to the top level of the module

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
                setTimeout(() => getAllConfigured_Units(setUnitsList), 500); // Simulate loading delay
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
            <a
              key={unit.value || index}
              href="ui-list-group.html#"
              className="list-group-item list-group-item-action"
            >
              {unit.label}
            </a>
          ))
        )}
      </div>
    </>
  );
}

export default UnitListing;
