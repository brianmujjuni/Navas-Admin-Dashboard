import DashboardSideBar from "./dash_side_bar";

function DashboardStats() {
  return (
    <>
      <div className="row">
        <div className="col">
          <div className="row row-cols-xxl-4 row-cols-md-2 row-cols-1 text-center">
            <div className="col">
              <div className="card">
                <div className="card-body">
                  <h5
                    className="text-muted fs-13 text-uppercase"
                    title="Number of Orders"
                  >
                    Total Units
                  </h5>
                  <div className="d-flex align-items-center justify-content-center gap-2 my-2 py-1">
                    <div className="user-img fs-42 flex-shrink-0">
                      <span className="avatar-title text-bg-primary rounded-circle fs-22">
                        <i className="ti ti-devices-share"></i>
                      </span>
                    </div>
                    <h3 className="mb-0 fw-bold">687</h3>
                  </div>
                  <p className="mb-0 text-muted">
                    <span className="text-primary me-2">
                      <i className="ti ti-chevron-right-pipe"></i>
                    </span>
                    <span className="text-nowrap">Since 18-January-2025</span>
                  </p>
                </div>
              </div>
            </div>
            <div className="col">
              <div className="card">
                <div className="card-body">
                  <h5
                    className="text-muted fs-13 text-uppercase"
                    title="Units Online"
                  >
                    Units Online
                  </h5>
                  <div className="d-flex align-items-center justify-content-center gap-2 my-2 py-1">
                    <div className="user-img fs-42 flex-shrink-0">
                      <span className="avatar-title text-bg-primary rounded-circle fs-22">
                        <i className="ti ti-plug-connected" />
                      </span>
                    </div>
                    <h3 className="mb-0 fw-bold">90</h3>
                  </div>
                  <p className="mb-0 text-muted">
                    <span className="text-primary me-2">
                      <i className="ti ti-chevron-right-pipe"></i>
                    </span>
                    <span className="text-nowrap">Since 18-January-2025</span>
                  </p>
                </div>
              </div>
            </div>
            <div className="col">
              <div className="card">
                <div className="card-body">
                  <h5
                    className="text-muted fs-13 text-uppercase"
                    title="Number of Orders"
                  >
                    Units Offline
                  </h5>
                  <div className="d-flex align-items-center justify-content-center gap-2 my-2 py-1">
                    <div className="user-img fs-42 flex-shrink-0">
                      <span className="avatar-title text-bg-primary rounded-circle fs-22">
                        <i className="ti ti-plug-off"></i>
                      </span>
                    </div>
                    <h3 className="mb-0 fw-bold">80</h3>
                  </div>
                  <p className="mb-0 text-muted">
                    <span className="text-primary me-2">
                      <i className="ti ti-chevron-right-pipe"></i>
                    </span>
                    <span className="text-nowrap">Since 18-January-2025</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="col">
              <div className="card">
                <div className="card-body">
                  <div className="row">
                    <div className="col-md-4">
                      <h5
                        className="text-muted fs-13 text-uppercase"
                        title="Units Moving"
                      >
                        Units Moving
                      </h5>
                      <div className="d-flex align-items-center justify-content-center gap-2 my-2 py-1">
                        <div className="user-img fs-42 flex-shrink-0">
                          <span className="avatar-title text-bg-primary rounded-circle fs-22">
                            <i className="ti ti-bus"></i>
                          </span>
                        </div>
                        <h3 className="mb-0 fw-bold">87</h3>
                      </div>
                      <p className="mb-0 text-muted">
                        <span className="text-nowrap">
                          Since 18-January-2025
                        </span>
                      </p>
                    </div>
                    <div className="col-md-4">
                      <h5
                        className="text-muted fs-13 text-uppercase"
                        title="Units Moving"
                      >
                        Units Parked
                      </h5>
                      <div className="d-flex align-items-center justify-content-center gap-2 my-2 py-1">
                        <div className="user-img fs-42 flex-shrink-0">
                          <span className="avatar-title text-bg-primary rounded-circle fs-22">
                            <i className="ti ti-parking-circle"></i>
                          </span>
                        </div>
                        <h3 className="mb-0 fw-bold">87</h3>
                      </div>
                      <p className="mb-0 text-muted">
                        <span className="text-nowrap">
                          Since 18-January-2025
                        </span>
                      </p>
                    </div>
                    <div className="col-md-4">
                      <h5
                        className="text-muted fs-13 text-uppercase"
                        title="Units Moving"
                      >
                        Units Idiling
                      </h5>
                      <div className="d-flex align-items-center justify-content-center gap-2 my-2 py-1">
                        <div className="user-img fs-42 flex-shrink-0">
                          <span className="avatar-title text-bg-primary rounded-circle fs-22">
                            <i className="ti ti-engine"></i>
                          </span>
                        </div>
                        <h3 className="mb-0 fw-bold">87</h3>
                      </div>
                      <p className="mb-0 text-muted">
                        <span className="text-nowrap">
                          Since 18-January-2025
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <DashboardSideBar></DashboardSideBar>
      </div>
    </>
  );
}

export default DashboardStats;
