import { Navbar, Nav, NavDropdown, Container } from "react-bootstrap";
import { useLocation } from "react-router-dom";
import "./customStyles/NavigationBar.css";
import { getCookie } from "./services/UserService";

// Define type for navigation items
type NavItem = {
  path: string;
  title: string;
  icon: string;
  group?: string;
};

function NavigationBar() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  // Organized navigation items
  let navItems: NavItem[] = [
    { path: "/dashboard", title: "Dashboard", icon: "ti ti-dashboard" },
    { path: "/monitoring", title: "Live", icon: "ti ti-world" },
    // { path: "/tracks", title: "History", icon: "ti ti-antenna" },
    { path: "/reports", title: "Reports", icon: "ti ti-report" },
    { path: "/events-management", title: "Alerts", icon: "ti ti-bell" },
    { path: "/geofence", title: "Geofence", icon: "ti ti-fence" },
    { path: "/devices", title: "Units", icon: "ti ti-device-desktop-code" },
    { path: "/user-management", title: "Users", icon: "ti ti-users-group" },
    {
      path: "/clients-management",
      title: "Clients",
      icon: "ti ti-users-group",
      group: "management",
    },
    {
      path: "/assets-management",
      title: "Assets",
      icon: "ti ti-users-group",
      group: "management",
    },
    {
      path: "/groups",
      title: "Groups",
      icon: "ti ti-users-group",
      group: "management",
    },
    { path: "/spartan-ai", title: "Spartan-AI", icon: "ti ti-robot" },
  ];

  // const loggedIndUserRight = getCookie("_stl_ggl_lvx");
  // Conditionally exclude specific items
  if (
    getCookie("_usr_navlink") === "admin" ||
    getCookie("_stl_ggl_lvx") === "client"
  ) {
    navItems = navItems.filter(
      (item) =>
        item.path !== "/clients-management" &&
        item.path !== "/assets-management"
    );
  }
  //

  if (
    getCookie("_stl_ggl_lvx") === "client" &&
    getCookie("_usr_navlink") === "user"
  ) {
    navItems = navItems.filter((item) => item.path !== "/user-management");
  }

  // Group items if needed (example grouping management items)
  const mainItems = navItems.filter((item) => !item.group);
  const managementItems = navItems.filter(
    (item) => item.group === "management"
  );

  return (
    <header className="topnav bg-midnight-blue">
      <Navbar expand="lg" className="navbar">
        <Container fluid className="page-container">
          <Navbar.Toggle aria-controls="topnav-menu-content" />
          <Navbar.Collapse id="topnav-menu-content">
            <Nav className="navbar-nav">
              {/* Render main items */}
              {mainItems.map((item) => (
                <Nav.Item key={item.path} className="nav-item">
                  <Nav.Link
                    className={`nav-link ${
                      isActive(item.path) ? "active-route" : ""
                    }`}
                    href={item.path}
                  >
                    <span className="menu-icon">
                      <i className={item.icon}></i>
                    </span>
                    <span className="menu-text">{item.title}</span>
                  </Nav.Link>
                </Nav.Item>
              ))}

              {/* Grouped items dropdown */}
              {managementItems.length > 0 && (
                <NavDropdown
                  title={
                    <>
                      <span className="menu-icon">
                        <i className="ti ti-adjustments"></i>
                      </span>
                      <span className="menu-text">Management</span>
                    </>
                  }
                  id="management-dropdown"
                  className="nav-item dropdown hover-dropdown"
                >
                  {managementItems.map((item) => (
                    <NavDropdown.Item
                      key={item.path}
                      className={`dropdown-item ${
                        isActive(item.path) ? "active-route" : ""
                      }`}
                      href={item.path}
                    >
                      <span className="menu-icon">
                        <i className={item.icon}></i>
                      </span>
                      <span className="menu-text">{item.title}</span>
                    </NavDropdown.Item>
                  ))}
                </NavDropdown>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
}

export default NavigationBar;
