import SearchSystem from "../../search_system";
import Header from "../../header";
import NavigationBar from "../../navbar";
import TheMap from "../../map";
import Footer from "../../footer";
import { Tooltip, OverlayTrigger } from "react-bootstrap";
import { useEffect, useRef, useState } from "react";

export default function Drivers() {
  const selectDropdownRef = useRef<HTMLDivElement | null>(null);
  const [showSelectOptions, setShowSelectOptions] = useState(false);

  useEffect(() => {
    const handlClickOutside = (event: MouseEvent) => {
      if (
        selectDropdownRef.current &&
        !selectDropdownRef.current.contains(event.target as Node)
      ) {
        setShowSelectOptions(false);
      }
    };

    document.addEventListener("mousedown", handlClickOutside);
    return () => {
      document.removeEventListener("mousedown", handlClickOutside);
    };
  }, []);
  return (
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
                    <div className="col-md-12 gap-2">
                      <div className="row md-5">
                        <div className="col-md-4">
                          <button type="button" className="btn btn-light">
                            New
                          </button>
                        </div>
                        <div className="col-md-4">
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Choose drivers category"
                            onFocus={() => setShowSelectOptions(true)}
                          />
                          {showSelectOptions && (
                            <ul
                              className="list-group position-absolute w-50 mt-1"
                              style={{ zIndex: 1000 }}
                            >
                              <li
                                className="list-group-item list-group-item-action"
                                onClick={() => setShowSelectOptions(false)}
                              >
                                No results found
                              </li>
                              <li className="list-group-item list-group-item-action">
                                No results found
                              </li>
                              <li className="list-group-item list-group-item-action">
                                No results found
                              </li>
                              <li className="list-group-item list-group-item-action">
                                No results found
                              </li>
                            </ul>
                          )}
                        </div>
                        <div className="col-md-4">
                          <input
                            type="text"
                            name="imei"
                            className="form-control"
                            placeholder="Search..."
                          />
                        </div>
                      </div>
                      {/* drivers list starts here */}
                      <div className="card">
                        <div className="card-body">
                          <div className="d-flex justify-content-between align-items-center border-bottom ">
                            <div className="d-flex flex-row flex-wrap align-items-center">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  value=""
                                  id="flexCheckDefault"
                                />
                              </div>

                              <a
                                href="javascript:void(0);"
                                className="btn btn-soft-danger btn-icon btn-sm m-1 rounded-circle"
                              >
                                <i className="ti ti-sort-ascending-letters fs-3"></i>
                              </a>

                              <a
                                href="javascript:void(0);"
                                className="btn btn-soft-danger btn-icon btn-sm rounded-circle"
                              >
                                <i className="ti ti-chart-dots-3 fs-3"></i>
                              </a>
                            </div>

                            <div className="">
                              <OverlayTrigger
                                placement="bottom" // Tooltip position (top, bottom, left, right)
                                overlay={
                                  <Tooltip id="tooltip-car">
                                    Current Assignment
                                  </Tooltip>
                                } // Tooltip text
                              >
                                <a
                                  href="javascript:void(0);"
                                  className="btn btn-soft-danger btn-icon btn-sm m-1 rounded-circle"
                                >
                                  {" "}
                                  <i className="ti ti-car fs-3"></i>
                                </a>
                              </OverlayTrigger>
                              <OverlayTrigger
                                placement="bottom" // Tooltip position (top, bottom, left, right)
                                overlay={
                                  <Tooltip id="tooltip-car">
                                    Assignment History
                                  </Tooltip>
                                } // Tooltip text
                              > 
                              <a
                                href="javascript:void(0);"
                                className="btn btn-soft-danger btn-icon btn-sm m-1 rounded-circle"
                              >
                                {" "}
                                <i className="ti ti-alarm fs-3"></i>
                              </a>
                              </OverlayTrigger>
                              <OverlayTrigger
                                placement="bottom" // Tooltip position (top, bottom, left, right)
                                overlay={
                                  <Tooltip id="tooltip-car">
                                    Properties
                                  </Tooltip>
                                } // Tooltip text
                              > 
                              <a
                                href="javascript:void(0);"
                                className="btn btn-soft-danger btn-icon btn-sm  m-1 rounded-circle"
                              >
                                {" "}
                                <i className="ti ti-settings fs-3"></i>
                              </a>
                              </OverlayTrigger>
                              <OverlayTrigger
                                placement="bottom" // Tooltip position (top, bottom, left, right)
                                overlay={
                                  <Tooltip id="tooltip-car">
                                    Copy
                                  </Tooltip>
                                } // Tooltip text
                              > 
                              <a
                                href="javascript:void(0);"
                                className="btn btn-soft-danger btn-icon btn-sm m-1 rounded-circle"
                              >
                                {" "}
                                <i className="ti ti-copy fs-3"></i>
                              </a>
                              </OverlayTrigger>
                              <OverlayTrigger
                                placement="bottom" // Tooltip position (top, bottom, left, right)
                                overlay={
                                  <Tooltip id="tooltip-car">
                                    Delete Selected
                                  </Tooltip>
                                } // Tooltip text
                              > 
                              <a
                                href="javascript:void(0);"
                                className="btn btn-soft-danger btn-icon btn-sm m-1 rounded-circle"
                              >
                                {" "}
                                <i className="ti ti-x fs-3"></i>
                              </a>
                             </OverlayTrigger>
                            </div>
                          </div>
                          {/* list is here */}
                          <div className="d-flex justify-content-between align-items-center border-bottom ">
                            <div className="d-flex flex-row flex-wrap align-items-center">
                              <div className="form-check shadow">
                                <input
                                  className="form-check-input "
                                  type="checkbox"
                                  value=""
                                  id="flexCheckDefault"
                                />
                              </div>

                              <a
                                href="javascript:void(0);"
                                className="btn btn-soft-danger btn-icon btn-sm m-1 rounded-circle"
                              >
                                <i className="ti ti-steering-wheel btn-sm fs-5 "></i>
                              </a>

                              <p className="m-2 fw-semibold">Mujjuni Brian</p>
                            </div>

                            <div className="">
                              <a
                                href="javascript:void(0);"
                                className="btn btn-soft-danger btn-icon btn-sm m-1 rounded-circle"
                              >
                                {" "}
                                <i className="ti ti-car fs-5"></i>
                              </a>
                              <a
                                href="javascript:void(0);"
                                className="btn btn-soft-danger btn-icon btn-sm m-1 rounded-circle"
                              >
                                {" "}
                                <i className="ti ti-alarm fs-5"></i>
                              </a>
                              <a
                                href="javascript:void(0);"
                                className="btn btn-soft-danger btn-icon btn-sm  m-1 rounded-circle"
                              >
                                {" "}
                                <i className="ti ti-settings"></i>
                              </a>
                              <a
                                href="javascript:void(0);"
                                className="btn btn-soft-danger btn-icon btn-sm m-1 rounded-circle"
                              >
                                {" "}
                                <i className="ti ti-copy fs-5"></i>
                              </a>
                              <a
                                href="javascript:void(0);"
                                className="btn btn-soft-danger btn-icon btn-sm m-1 rounded-circle"
                              >
                                {" "}
                                <i className="ti ti-x fs-5"></i>
                              </a>
                            </div>
                          </div>
                          {/*  */}
                        </div>
                      </div>

                      {/* drivers list ends here */}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <TheMap />
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}
