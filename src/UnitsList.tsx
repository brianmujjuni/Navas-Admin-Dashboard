import SearchSystem from "./search_system";
import NavigationBar from "./navbar";
import "./assets/dash-assets/css/map.css";
import Header from "./header";
import TheMap from "./map";
import AddUnitModal from "./AddUnitModal";
import openModal from "./AddUnitModal";

const UnitsList = () => {
  return (
    <>
      <div className="wrapper">
        <Header />
        <SearchSystem />
        <NavigationBar />
        <AddUnitModal />

        <div className="page-content">
          <div className="page-container">
            <br />
            <div className="row">
              <div className="col-md-4">
                <div className="card">
                  <h5 className="card-header bg-light">Units Management</h5>
                  <div className="card-bod">
                    <br />
                    <div className="row">
                      <div className="col-md-4">
                        <button
                          type="button"
                          className="btn btn-dark"
                          onClick={openModal}
                        >
                          <i className="ti ti-plus fs-18"></i> &nbsp;New
                        </button>
                      </div>
                      <div className="col-md-8">
                        <input
                          type="email"
                          id="example-email"
                          name="example-email"
                          className="form-control"
                          placeholder="Search Unit..."
                        />
                      </div>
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

export default UnitsList;
