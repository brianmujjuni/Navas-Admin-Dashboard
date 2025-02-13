import SearchSystem from "../../search_system";
import Header from "../../header";
import NavigationBar from "../../navbar";
import TheMap from "../../map";
import Footer from "../../footer";

export default function Drivers() {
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
                      <div className="row">
                        <div className="col-md-4">
                        <button type="button" className="btn btn-light">New</button>
                        </div>
                        <div className="col-md-4">
                            <input type="text"  className="form-control" placeholder="Choose drivers category" />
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
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}
