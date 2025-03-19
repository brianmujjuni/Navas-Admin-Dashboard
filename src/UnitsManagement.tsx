import SearchSystem from "./search_system";
import NavigationBar from "./navbar";
import "./assets/dash-assets/css/map.css";
import Header from "./header";
import UnitListing from "./UnitList";
import UnitConfigurator from "./Units_Configurator";
import Footer from "./footer";

const UnitsList = () => {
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
                  <h5 className="card-header bg-light">Units List</h5>
                  <div className="card-bod">
                    <br />
                    <div className="row">
                      <div className="col-md-8" style={{ marginLeft: "2%" }}>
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

                    <UnitListing></UnitListing>
                  </div>
                </div>
              </div>
              <div className="col-md-8">
                <div className="card">
                  <div className="card-body">
                    <UnitConfigurator></UnitConfigurator>
                  </div>
                </div>
              </div>
            </div>
          </div>

         <Footer/>
        </div>
      </div>
    </>
  );
};

export default UnitsList;
