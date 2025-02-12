import { useState, useEffect, useRef } from "react";

function UnitConfigurator() {
  const [activeTab, setActiveTab] = useState("home-b2");

  // Device Model Dropdown
  const [searchQueryModel, setSearchQueryModel] = useState("");
  const [showDropdownModel, setShowDropdownModel] = useState(false);
  const [selectedModel, setSelectedModel] = useState("");

  // Simcard Dropdown
  const [searchQueryType, setSearchQueryType] = useState("");
  const [showDropdownType, setShowDropdownType] = useState(false);
  const [selectedType, setSelectedType] = useState("");

  // References for detecting clicks outside
  const modelDropdownRef = useRef<HTMLDivElement | null>(null);
  const simcardDropdownRef = useRef<HTMLDivElement | null>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        modelDropdownRef.current &&
        !modelDropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdownModel(false);
      }
      if (
        simcardDropdownRef.current &&
        !simcardDropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdownType(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const deviceModels = [
    { value: "", label: "None" },
    { value: "xirgo_global", label: "Xirgo Global" },
    { value: "teltonika", label: "Teltonika" },
    { value: "wetrack2_gto6", label: "Wetrack2 / GTo6 Protocol" },
    { value: "ruptela", label: "Ruptela" },
  ];

  const simCards = [
    { value: "", label: "None" },
    { value: "id_93922933", label: "+256757635222" },
    { value: "id_32222939", label: "+256788575166" },
    { value: "id13933333", label: "+2567836722232" },
  ];

  const filteredModels = deviceModels.filter((device) =>
    device.label.toLowerCase().includes(searchQueryModel.toLowerCase())
  );

  const filteredSimcards = simCards.filter((type) =>
    type.label.toLowerCase().includes(searchQueryType.toLowerCase())
  );

  return (
    <div className="col-xl-12">
      <div className="card-header border-bottom border-dashed d-flex align-items-center">
        <h4 className="header-title">Unit Configuration ToolKit</h4>
      </div>

      {/* Device Model Dropdown (Top Right) */}
      <div
        ref={modelDropdownRef}
        style={{ float: "right", position: "relative", width: "250px" }}
      >
        <input
          type="text"
          className="form-control"
          placeholder="Choose Device Model"
          value={selectedModel || searchQueryModel}
          onChange={(e) => setSearchQueryModel(e.target.value)}
          onFocus={() => setShowDropdownModel(true)}
        />
        {showDropdownModel && (
          <ul
            className="list-group position-absolute w-100 mt-1"
            style={{ zIndex: 1000 }}
          >
            {filteredModels.length > 0 ? (
              filteredModels.map((device) => (
                <li
                  key={device.value}
                  className="list-group-item list-group-item-action"
                  onClick={() => {
                    setSelectedModel(device.label);
                    setSearchQueryModel("");
                    setShowDropdownModel(false);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  {device.label}
                </li>
              ))
            ) : (
              <li className="list-group-item text-muted">No results found</li>
            )}
          </ul>
        )}
      </div>

      {/* Tabs Navigation */}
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

      {/* Tab Content */}
      <div className="tab-content">
        <div
          className={`tab-pane ${activeTab === "home-b2" ? "show active" : ""}`}
          id="home-b2"
        >
          <div className="row">
            <div className="col-md-4">
              <input
                type="text"
                name="imei"
                className="form-control"
                placeholder="IMEI Number..."
              />
            </div>
            <div className="col-md-4">
              <input
                type="text"
                name="deviceName"
                className="form-control"
                placeholder="Device Name"
              />
            </div>
            <div
              className="col-md-4 position-relative"
              ref={simcardDropdownRef}
            >
              {/* Simcard Dropdown */}
              <input
                type="text"
                className="form-control"
                placeholder="Select Simcard"
                value={selectedType || searchQueryType}
                onChange={(e) => setSearchQueryType(e.target.value)}
                onFocus={() => setShowDropdownType(true)}
              />
              {showDropdownType && (
                <ul
                  className="list-group position-absolute w-100 mt-1"
                  style={{ zIndex: 1000 }}
                >
                  {filteredSimcards.length > 0 ? (
                    filteredSimcards.map((type) => (
                      <li
                        key={type.value}
                        className="list-group-item list-group-item-action"
                        onClick={() => {
                          setSelectedType(type.label);
                          setSearchQueryType("");
                          setShowDropdownType(false);
                        }}
                        style={{ cursor: "pointer" }}
                      >
                        {type.label}
                      </li>
                    ))
                  ) : (
                    <li className="list-group-item text-muted">
                      No results found
                    </li>
                  )}
                </ul>
              )}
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
            ideas..."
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
