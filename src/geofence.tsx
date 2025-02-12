import SearchSystem from "./search_system";
import NavigationBar from "./navbar";
import "./assets/dash-assets/css/map.css";
import Header from "./header";
import TheMap from "./map";
import { useState } from "react";
import GeofenceTable from "./geofence_table";

const DefaultUnitChoice = "";

const Geofence = () => {
  const [activeTab, setActiveTab] = useState("tab1");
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
              <div className="col-md-5">
                <div className="card">
                  <div className="card-body">
                    <div className="row">
                      {/* tabs start here */}
                      <div className="col-md-12 gap-2">
                        <div className="d-flex flex-row mb-3 justify-content-around">
                          <div className="btn-group btn-group-lg">
                            <a
                              href="#"
                              className={`btn btn-primary aria-current="page" ${
                                activeTab === "tab1" ? "active" : ""
                              }`}
                              onClick={() => setActiveTab("tab1")}
                            >
                              Geofence
                            </a>
                            <a
                              href="#"
                              className={`btn btn-primary aria-current="page" ${
                                activeTab === "tab2" ? "active" : ""
                              }`}
                              onClick={() => setActiveTab("tab2")}
                            >
                              Group
                            </a>
                          </div>
                        </div>
                      </div>
                      {/* tabs end here */}
                      {/* geofence table list starts here */}
                      <div className="row">
                        <div className="col-md-12">
                          <form className="row gy-2 gx-3 align-items-center ">
                            <div className="col-md-1">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  id="autoSizingCheck"
                                ></input>
                              </div>
                            </div>
                            <div className="col-md-2">
                              <button type="button" className="btn btn-light">
                                New
                              </button>
                            </div>
                            <div className="col-md-1 pm-1">
                              <button type="button" className="btn btn-light">
                                A
                              </button>
                            </div>
                            <div className="col-md-4">
                              <label
                                className="visually-hidden"
                                htmlFor="autoSizingSelect"
                              >
                                Preference
                              </label>
                              <select
                                className="form-select"
                                id="autoSizingSelect"
                              >
                                <option selected>Choose...</option>
                                <option value="1">One</option>
                                <option value="2">Two</option>
                                <option value="3">Three</option>
                              </select>
                            </div>
                            <div className="col-md-4">
                              <label className="visually-hidden">Name</label>
                              <input
                                type="text"
                                className="form-control"
                                id="autoSizingInput"
                                placeholder="search"
                              ></input>
                            </div>
                          </form>
                        </div>
                          {/* geofence list */}
                      <div className="col-md-12">
                        <div className="card">
                            <div className="card-body">
                                <GeofenceTable/>
                            </div>
                        </div>
                      </div>
                      </div>
                      {/* geofence table list ends here */}
                    

                    </div>
                  </div>
                </div>
              </div>

              <TheMap></TheMap>
            </div>
          </div>

          <footer className="footer">
            <div className="page-container">
              <div className="row">
                <div className="col-md-6 text-center text-md-start">
                  {new Date().getFullYear()} &copy; 3D SERVICES™ - all rights
                  reserved
                </div>
                <div className="col-md-6">
                  <div className="text-md-end footer-links d-none d-md-block">
                    <a href="javascript: void(0);">
                      <i className="ti ti-location-search"></i>
                      &nbsp;&nbsp; Unit Logs
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
};

export default Geofence;
