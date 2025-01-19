import SearchSystem from "./search_system";
import NavigationBar from "./navbar";
import Header from "./header";
import DashboardStats from "./dashboard_stats";

const Dashboard = () => (
  <div className="wrapper">
    <Header></Header>
    <SearchSystem></SearchSystem>
    <NavigationBar></NavigationBar>

    <div className="page-content">
      <div className="page-container">
        <div className="page-title-head d-flex align-items-sm-center flex-sm-row flex-column gap-2">
          <div className="flex-grow-1">
            <h4 className="fs-18 fw-semibold mb-0">System Panel</h4>
          </div>

          <div className="text-end">
            <ol className="breadcrumb m-0 py-0">
              <li className="breadcrumb-item active">Narvas-System</li>
            </ol>
          </div>
        </div>

        <DashboardStats></DashboardStats>
      </div>

      <footer className="footer">
        <div className="page-container">
          <div className="row">
            <div className="col-md-6 text-center text-md-start">
              <script>document.write(new Date().getFullYear())</script> &copy;
              3D SERVICES&trade; - all rights reserved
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
);

export default Dashboard;
