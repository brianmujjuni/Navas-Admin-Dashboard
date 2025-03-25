import { useState, useEffect } from "react";
import SearchSystem from "./search_system";
import NavigationBar from "./navbar";
import "./assets/dash-assets/css/map.css";
import Header from "./header";
//import TheMap from "./map";
import Preloader from "./uis-basics/preloader";
import Footer from "./footer";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import axios from "axios";

const mapContainerStyle = {
  width: "100%",
  height: window.innerHeight > 600 ? "600px" : `${window.innerHeight * 0.8}px`,
};

const center = {
  lat: 1.3733,
  lng: 32.2903,
};

const TheMap = () => {
  return (
    <div className="col-md-8 col-sm-12">
      <LoadScript googleMapsApiKey="AIzaSyCi_02ZC4aH5LpyrTOEKs6Pc2SUPTvoamM">
        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          zoom={7}
          center={center}
          options={{
            fullscreenControl: false,
            gestureHandling: "greedy",
          }}
        >
          <Marker position={center} />
        </GoogleMap>
      </LoadScript>
    </div>
  );
};

const Monitoring = () => {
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
                  <h5
                    className="card-header bg-dark"
                    style={{ color: "white" }}
                  >
                    Fleet Monitoring
                  </h5>
                  <div className="card-bod">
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
                          <i className="ti ti-dots-vertical fs-18"></i>{" "}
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
                            key={unit.value || index}
                            href="ui-list-group.html#"
                            className="list-group-item list-group-item-action"
                          >
                            {unit.label}
                          </a>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <TheMap></TheMap>
            </div>
          </div>

          <Footer />
        </div>
      </div>
    </>
  );
};

export default Monitoring;
