import { Navbar, Nav, NavDropdown, Container } from "react-bootstrap";
import { useLocation } from "react-router-dom";
import "./customStyles/NavigationBar.css";

function NavigationBar() {
  const location = useLocation();

  const isActive = (path: any) => {
    return location.pathname === path;
  };

  return (
    <header className="topnav bg-midnight-blue" >
      <Navbar expand="lg" className="navbar">
        <Container fluid className="page-container">
          <Navbar.Collapse id="topnav-menu-content">
            <Nav className="navbar-nav" >
              <Nav.Item className="nav-item">
                <Nav.Link
                  className={`nav-link ${
                    isActive("/dashboard") ? "active-route" : ""
                  }`}
                  href="/dashboard"
                >
                  <span className="menu-icon">
                    <i className="ti ti-dashboard"></i>
                  </span>
                  <span className="menu-text"> Dashboard </span>
                </Nav.Link>
              </Nav.Item>

              <Nav.Item className="nav-item nav-item-color" >
                <Nav.Link
                  className={`nav-link ${
                    isActive("/monitoring") ? "active-route" : ""
                  }`}
                  href="/monitoring"
                >
                  <span className="menu-icon">
                    <i className="ti ti-world" ></i>
                  </span>
                  <span className="menu-text">Live</span>
                </Nav.Link>
              </Nav.Item>

              <Nav.Item className="nav-item" >
                <Nav.Link
                  className={`nav-link ${
                    isActive("/tracks") ? "active-route" : ""
                  }`}
                  href="/tracks"
                >
                  <span className="menu-icon">
                    <i className="ti ti-antenna"></i>
                  </span>
                  <span className="menu-text">History</span>
                </Nav.Link>
              </Nav.Item>

              <Nav.Item className="nav-item">
                <Nav.Link
                  className={`nav-link ${
                    isActive("/reports") ? "active-route" : ""
                  }`}
                  href="/reports"
                >
                  <span className="menu-icon">
                    <i className="ti ti-report"></i>
                  </span>
                  <span className="menu-text">Reports</span>
                </Nav.Link>
              </Nav.Item>

              <Nav.Item className="nav-item">
                <Nav.Link
                  className={`nav-link ${
                    isActive("/geofence") ? "active-route" : ""
                  }`}
                  href="/geofence"
                >
                  <span className="menu-icon">
                    <i className="ti ti-fence"></i>
                  </span>
                  <span className="menu-text">Geofence</span>
                </Nav.Link>
              </Nav.Item>

              <Nav.Item className="nav-item">
                <Nav.Link
                  className={`nav-link ${
                    isActive("/devices") ? "active-route" : ""
                  }`}
                  href="/devices"
                >
                  <span className="menu-icon">
                    <i className="ti ti-device-desktop-code"></i>
                  </span>
                  <span className="menu-text">Units</span>
                </Nav.Link>
              </Nav.Item>

              <Nav.Item className="nav-item">
                <Nav.Link
                  className={`nav-link ${
                    isActive("/user-management") ? "active-route" : ""
                  }`}
                  href="/user-management"
                >
                  <span className="menu-icon">
                    <i className="ti ti-users-group"></i>
                  </span>
                  <span className="menu-text">Users</span>
                </Nav.Link>
              </Nav.Item>
              <Nav.Item className="nav-item">
                <Nav.Link
                  className={`nav-link ${
                    isActive("/clients-management") ? "active-route" : ""
                  }`}
                  href="/clients-management"
                >
                  <span className="menu-icon">
                    <i className="ti ti-users-group"></i>
                  </span>
                  <span className="menu-text">Clients</span>
                </Nav.Link>
              </Nav.Item>
              <Nav.Item className="nav-item">
                <Nav.Link
                  className={`nav-link ${
                    isActive("/assets-management") ? "active-route" : ""
                  }`}
                  href="/assets-management"
                >
                  <span className="menu-icon">
                    <i className="ti ti-users-group"></i>
                  </span>
                  <span className="menu-text">Assets</span>
                </Nav.Link>
              </Nav.Item>

              <NavDropdown
                title={
                  <>
                    <span className="menu-icon">
                      <i className="ti ti-adjustments-plus"></i>
                    </span>
                    <span className="menu-text">More Actions</span>
                    <div className="menu-arrow"></div>
                  </>
                }
                id="topnav-layouts"
                className={`nav-item dropdown hover-dropdown ${
                  isActive("/drivers") ? "active-route" : ""
                }`}
                show={false}
              >
                <NavDropdown.Item
                  className={`dropdown-item ${
                    isActive("/drivers") ? "active-route" : ""
                  }`}
                  href="/drivers"
                >
                  <span className="menu-icon">
                    <i className="ti ti-steering-wheel"></i>
                  </span>
                  <span className="menu-text">Drivers</span>
                </NavDropdown.Item>
              </NavDropdown>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
}

export default NavigationBar;
