import { useState } from "react";

function UnitConfigurator() {
  const [activeTab, setActiveTab] = useState("home-b2");

  return (
    <div className="col-xl-12">
      <div className="card-header border-bottom border-dashed d-flex align-items-center">
        <h4 className="header-title">Unit Configuration ToolKit</h4>
      </div>
      <div style={{ float: "right" }}>
        <select className="form-control">
          <option value="">Choose Device Model</option>
          <option value="xirgo_global">Xirgo Global</option>
          <option value="teltonika">Teltonika</option>
          <option value="wetrack2_gto6">Wetrack2 / GTo6 Protocol</option>
          <option value="ruptela">Ruptela</option>
        </select>
      </div>

      <ul className="nav nav-tabs nav-justified nav-bordered nav-bordered-danger mb-3">
        {[
          { id: "home-b2", icon: "ti ti-home", label: "Device Properties" },
          {
            id: "profile-b2",
            icon: "ti ti-user-circle",
            label: "Parameter Configuration",
          },
          {
            id: "settings-b2",
            icon: "ti ti-settings",
            label: "Display Parameters",
          },
        ].map((tab) => (
          <li className="nav-item" key={tab.id}>
            <button
              className={`nav-link ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
              aria-controls={tab.id}
            >
              <i className={`${tab.icon} fs-18 me-md-1`}></i>
              <span className="d-none d-md-inline-block">{tab.label}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="tab-content">
        <div
          className={`tab-pane ${activeTab === "home-b2" ? "show active" : ""}`}
          id="home-b2"
        >
          <div className="row">
            <div className="col-md-4">
              <input
                type="email"
                id="example-email"
                name="example-email"
                className="form-control"
                placeholder="Imei Number..."
              />
            </div>
            <div className="col-md-4">
              <input
                type="email"
                id="example-email"
                name="example-email"
                className="form-control"
                placeholder="Device Name"
              />
            </div>
            <div className="col-md-4">
              <div className="mb-3">
                <select
                  className="form-control"
                  id="choices-single-no-search"
                  name="choices-single-no-search"
                  data-choices
                  data-choices-search-false="true"
                  data-choices-removeItem="true"
                >
                  <option value="Zero">Zero</option>
                  <option value="One">One</option>
                  <option value="Two">Two</option>
                  <option value="Three">Three</option>
                  <option value="Four">Four</option>
                  <option value="Five">Five</option>
                  <option value="Six">Six</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        <div
          className={`tab-pane ${
            activeTab === "profile-b2" ? "show active" : ""
          }`}
          id="profile-b2"
        >
          <p className="mb-0">
            <span className="px-1 rounded me-1 fw-semibold d-inline-block bg-danger-subtle text-danger float-start">
              P
            </span>
            "Hi there! I'm a passionate individual who loves to explore new
            ideas and connect with like-minded people..."
          </p>
        </div>
        <div
          className={`tab-pane ${
            activeTab === "settings-b2" ? "show active" : ""
          }`}
          id="settings-b2"
        >
          <p className="mb-0">
            <span className="px-1 rounded me-1 fw-semibold d-inline-block bg-secondary-subtle text-secondary float-start">
              S
            </span>
            In the heart of a bustling city lies a quaint little cafe...
          </p>
        </div>
      </div>
    </div>
  );
}

export default UnitConfigurator;
