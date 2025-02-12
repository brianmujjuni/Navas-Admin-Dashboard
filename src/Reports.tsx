import SearchSystem from "./search_system";
import NavigationBar from "./navbar";
import Header from "./header";
import PreviousReportsLog from "./Previous_Reports_Log";

const DefaultUnitChoice = "";
const PdfFormart = "pdf";
const ExcellFormart = "excel";

const Reports = () => {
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
                          <b>Client</b>
                        </h5>
                      </div>
                      <div className="col-md-7">
                        <select className="form-select">
                          <option value={DefaultUnitChoice}>
                            Choose Client
                          </option>
                        </select>
                      </div>
                    </div>
                    <br />
                    <div className="row">
                      <div className="col-md-5">
                        <h5>
                          <b>Units</b>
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
                          <b>Export Format</b>
                        </h5>
                      </div>
                      <div className="col-md-7">
                        <select className="form-select">
                          <option value={DefaultUnitChoice}>
                            Choose Format
                          </option>
                          <option value={PdfFormart}>PDF Format</option>
                          <option value={ExcellFormart}>Excell Format</option>
                        </select>
                      </div>
                    </div>
                    <br />
                    <div className="row">
                      <div className="col-md-5">
                        <h5>
                          <b>Start Date</b>
                        </h5>
                      </div>
                      <div className="col-md-7">
                        <input
                          type="date"
                          className="form-control"
                          placeholder="YYYY-MM-DD"
                          required
                        />
                      </div>
                    </div>
                    <br />
                    <div className="row">
                      <div className="col-md-5">
                        <h5>
                          <b>End Date</b>
                        </h5>
                      </div>
                      <div className="col-md-7">
                        <input
                          type="date"
                          className="form-control"
                          placeholder="YYYY-MM-DD"
                          required
                        />
                      </div>
                    </div>
                    <br />

                    <button
                      type="submit"
                      className="btn btn-primary"
                      style={{ float: "right" }}
                    >
                      Generate Report
                    </button>
                    <br />
                  </div>
                </div>
              </div>

              <div className="col-md-8">
                <div className="card">
                  <div className="card-body">
                    <PreviousReportsLog></PreviousReportsLog>
                  </div>
                </div>
              </div>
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

export default Reports;
