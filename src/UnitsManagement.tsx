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
<<<<<<< HEAD
          <div className="page-container">
            <br />
            <div className="row">
              <div className="col-md-4">
                <div className="card">
                  <h5
                    className="card-header bg-dark"
                    style={{ color: "white" }}
                  >
                    <b>Units List</b>
                  </h5>
                  <div className="card-bod">
                    <UnitListing></UnitListing>
                  </div>
                </div>
              </div>
              <div className="col-md-8">
=======
          <div className="container-fluid">
            <br />
            <div className="row">
              <div className="col-md-6">
                <UnitListing/>
              </div>
              

              <div className="col-md-6">
>>>>>>> repo-b/mvpGeofence
                <div className="card">
                  <div className="card-body">
                    <UnitConfigurator></UnitConfigurator>
                  </div>
                </div>
              </div>
            </div>
          </div>

<<<<<<< HEAD
         <Footer/>
=======
          <Footer />
>>>>>>> repo-b/mvpGeofence
        </div>
      </div>
    </>
  );
};

export default UnitsList;
