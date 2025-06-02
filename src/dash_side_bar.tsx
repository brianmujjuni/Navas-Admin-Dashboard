function DashboardSideBar() {
  return (
    <>
      <div className="col-auto info-sidebar">
        <div className="alert alert-primary d-flex align-items-center">
          Help : +256-39-370-88-88
        </div>

        <div className="card bg-primary">
          <div className="card-body">
            <h1>
              <i className="ti ti-alert-square-rounded text-white"></i>
              &nbsp;&nbsp;
              <sup>
                <span style={{ fontSize: "65%", color: "white" }}>
                  <b>System Broadcast</b>
                </span>
              </sup>
            </h1>
            <h4 className="text-white">Planned System Upgrade!</h4>
            <p className="text-white text-opacity-75">
              Be advised that we shall be performing a system upgrade at 12:00
              AM - 06:00 AM EAT
            </p>
          </div>
        </div>

        <div className="card">
          <div className="card-body p-0 border-top border-dashed">
            <h4 className="header-title px-3 mb-2 mt-3">Recent Activity:</h4>
            <div
              className="my-3 px-3"
              data-simplebar="true"
              style={{ maxHeight: "370px" }}
            >
              <div className="timeline-alt py-0">
                <div className="timeline-item">
                  <i className="ti ti-lock-up bg-info-subtle text-info timeline-icon"></i>
                  <div className="timeline-item-info">
                    <a
                      href="javascript:void(0);"
                      className="link-reset fw-semibold mb-1 d-block"
                    >
                      Login From 192.0.01.1-uganda
                    </a>
                    <span className="mb-1">account logged in</span>
                    <p className="mb-0 pb-3">
                      <small className="text-muted">5 minutes ago</small>
                    </p>
                  </div>
                </div>

                <div className="timeline-item">
                  <i className="ti ti-lock-up bg-primary-subtle text-primary timeline-icon"></i>
                  <div className="timeline-item-info">
                    <a
                      href="javascript:void(0);"
                      className="link-reset fw-semibold mb-1 d-block"
                    >
                      Login From 192.0.01.1-uganda
                    </a>
                    <span className="mb-1">account logged in</span>
                    <p className="mb-0 pb-3">
                      <small className="text-muted">5 minutes ago</small>
                    </p>
                  </div>
                </div>

                <div className="timeline-item">
                  <i className="ti ti-lock-up bg-info-subtle text-info timeline-icon"></i>
                  <div className="timeline-item-info">
                    <a
                      href="javascript:void(0);"
                      className="link-reset fw-semibold mb-1 d-block"
                    >
                      Login From 192.0.01.1-uganda
                    </a>
                    <span className="mb-1">account logged in</span>
                    <p className="mb-0 pb-3">
                      <small className="text-muted">2 hours ago</small>
                    </p>
                  </div>
                </div>

                <div className="timeline-item">
                  <i className="ti ti-lock-up bg-primary-subtle text-primary timeline-icon"></i>
                  <div className="timeline-item-info">
                    <a
                      href="javascript:void(0);"
                      className="link-reset fw-semibold mb-1 d-block"
                    >
                      Login From 192.0.01.1-uganda
                    </a>
                    <span className="mb-1">account logged in</span>
                    <p className="mb-0 pb-3">
                      <small className="text-muted">14 hours ago</small>
                    </p>
                  </div>
                </div>

                <div className="timeline-item">
                  <i className="ti ti-lock-up bg-info-subtle text-info timeline-icon"></i>
                  <div className="timeline-item-info">
                    <a
                      href="javascript:void(0);"
                      className="link-reset fw-semibold mb-1 d-block"
                    >
                      Login From 192.0.01.1-uganda
                    </a>
                    <span className="mb-1">account logged in</span>
                    <p className="mb-0 pb-3">
                      <small className="text-muted">16 hours ago</small>
                    </p>
                  </div>
                </div>

                <div className="timeline-item">
                  <i className="ti ti-lock-up bg-primary-subtle text-primary timeline-icon"></i>
                  <div className="timeline-item-info">
                    <a
                      href="javascript:void(0);"
                      className="link-reset fw-semibold mb-1 d-block"
                    >
                      ProduLogin From 192.0.01.1-uganda
                    </a>
                    <span className="mb-1">account logged in</span>
                    <p className="mb-0 pb-3">
                      <small className="text-muted">22 hours ago</small>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default DashboardSideBar;
