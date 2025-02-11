import SearchSystem from "./search_system";
import NavigationBar from "./navbar";
import "./assets/dash-assets/css/map.css";
import Header from "./header";
import TheMap from "./map";

const Monitoring = () => {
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
                  <h5 className="card-header bg-light">Fleet Monitoring</h5>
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
                      className="d-flex justify-content-left align-items-left"
                      style={{ marginLeft: "8%" }}
                    >
                      <i className="ti ti-map-pin-question fs-18 me-2"></i>
                      <i className="ti ti-steering-wheel fs-18 me-2"></i>
                      <i className="ti ti-caravan fs-18 me-2"></i>
                      <i className="ti ti-viewfinder fs-18 me-2"></i>
                      <i className="ti ti-circle-arrow-right fs-18 me-2"></i>
                      <i className="ti ti-satellite fs-18 me-2"></i>
                      <i className="ti ti-cloud-network fs-18 me-2"></i>
                      <i className="ti ti-brand-speedtest fs-18 me-2"></i>
                      <i className="ti ti-battery-charging fs-18 me-2"></i>
                      <i className="ti ti-antenna fs-18 me-2"></i>
                      <i className="ti ti-clipboard-list fs-18 me-2"></i>
                      <i className="ti ti-message-2 fs-18 me-2"></i>
                      <i className="ti ti-photo-ai fs-18 me-2"></i>
                      <i className="ti ti-terminal-2 fs-18"></i>
                    </div>

                    <br />

                    <div className="list-group">
                      <a
                        href="ui-list-group.html#"
                        className="list-group-item list-group-item-action"
                      >
                        UBN 783N
                      </a>
                      <a
                        href="ui-list-group.html#"
                        className="list-group-item list-group-item-action"
                      >
                        UA 3433N
                      </a>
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

export default Monitoring;
