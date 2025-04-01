import SearchSystem from "./search_system";
import NavigationBar from "./navbar";
import "./assets/dash-assets/css/map.css";
import Header from "./header";
import TheMap from "./map";
import Footer from "./footer";
import { Container, Row } from "react-bootstrap";

const DefaultUnitChoice = "";

const Tracks = () => {
  return (
    <>
      <Row className="wrapper d-flex flex-column min-vh-100">
        <Header />
        <SearchSystem />
        <NavigationBar />
        <Container fluid className="mt-2">
          <Row>
          
          <div className="col-md-4 ">
              <div className="card">
                <div className="card-body">
                  {/* <div className="row">
                    <div className="col-md-5">
                      <h5>
                        <b>Client</b>
                      </h5>
                    </div>
                    <div className="col-md-7">
                      <select className="form-select">
                        <option value={DefaultUnitChoice}>Choose Client</option>
                      </select>
                    </div>
                  </div>
                  <br /> */}
                  {/* <div className="row">
                    <div className="col-md-5">
                      <h5>
                        <b>Unit</b>
                      </h5>
                    </div>
                    <div className="col-md-7">
                      <select className="form-select">
                        <option value={DefaultUnitChoice}>Choose Unit</option>
                      </select>
                    </div>
                  </div>
                  <br /> */}
                  {/* <div className="row">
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
                  </div> */}
                  {/* <br />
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
                  </div> */}

                  {/* <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ float: "right" }}
                  >
                    Show Track
                  </button> */}

                  {/* Add more buttons or elements as needed */}
                </div>
              </div>
            </div>
            <div className="col-md-12">
              <div className="card">
                <div className="card-body">
                  <TheMap />
                </div>
              </div>
            </div>
          </Row>
          <Row>
            <div className="col-md-12">
              <Footer />
            </div>
          </Row>
        </Container>
      </Row>

      {/* <div className="wrapper">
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
                          <b>Unit</b>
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
                      Show Track
                    </button>
                    <br />
                  </div>
                </div>
              </div>

              <TheMap></TheMap>
            </div>
          </div>

          <Footer/>
        </div>
      </div> */}
    </>
  );
};

export default Tracks;
