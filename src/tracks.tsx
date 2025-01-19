import SearchSystem from "./search_system";
import NavigationBar from "./navbar";
import "./assets/dash-assets/css/map.css";
import Header from "./header";
import TheMap from "./map";

const DefaultUnitChoice = "";

const Tracks = () => {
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
                          <b>Unit</b>
                        </h5>
                      </div>
                      <div className="col-md-7">
                        <select className="form-select">
                          <option value={DefaultUnitChoice}>Choose Unit</option>
                        </select>
                      </div>
                    </div>
                    <br />
                    <div className="row">
                      <div className="col-md-5">
                        <h5>
                          <b>Color</b>
                        </h5>
                      </div>
                      <div className="col-md-7">
                        <select className="form-select">
                          <option value={DefaultUnitChoice}>By Speed</option>
                        </select>
                      </div>
                    </div>
                    <br />
                    <div className="row">
                      <div className="col-md-5">
                        <h5>
                          <b>Line Thickness</b>
                        </h5>
                      </div>
                      <div className="col-md-7">
                        <select className="form-select">
                          <option value={DefaultUnitChoice}>
                            Choose Level
                          </option>
                        </select>
                      </div>
                    </div>
                    <br />
                    <div className="row">
                      <div className="col-md-5">
                        <h5>
                          <b>Show Annotations</b>
                        </h5>
                      </div>
                      <div className="col-md-7">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          id="customCheck1"
                        />
                      </div>
                    </div>
                    <br />
                    <div className="row">
                      <div className="col-md-5">
                        <h5>
                          <b>Apply Trip Detector</b>
                        </h5>
                      </div>
                      <div className="col-md-7">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          id="customCheck1"
                        />
                      </div>
                    </div>
                    <br />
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

export default Tracks;
