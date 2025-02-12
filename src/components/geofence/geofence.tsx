// import "./assets/dash-assets/css/map.css";
// import "../../assets/dash-assets/map.css"
import SearchSystem from "../../search_system";
import Header from "../../header";
import NavigationBar from "../../navbar"
import TheMap from "../../map";
import { useState } from "react";
import GeofenceTable from "./geofence_table";
import Footer from "../../footer";
import GeofenceGroup from "./geofence_group";
;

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
                      { activeTab === "tab1" ? (
                      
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
                              <GeofenceTable />
                            </div>
                          </div>
                        </div>
                      </div>
                   
                    ): (<GeofenceGroup/>)}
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

export default Geofence;
