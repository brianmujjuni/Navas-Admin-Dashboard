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
          <div className="container-fluid">
            <br />
            <div className="row">
              <div className="col-md-6">
                <UnitListing/>
              </div>
              

              <div className="col-md-6">
                <div className="card">
                  <div className="card-body">
                    <UnitConfigurator></UnitConfigurator>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Footer />
        </div>
      </div>
    </>
  );
};

export default UnitsList;
