import UILogo from "./assets/images/narvafleet.png";
import TopUserAccount from "./top_user_account";
import TopNotifications from "./top_notifications";
import TopApps from "./top_apps";
import TopSettings from "./top_settings";
<<<<<<< HEAD
=======
import { Link } from "react-router-dom";
>>>>>>> repo-b/mvpGeofence

function Header() {
  return (
    <>
<<<<<<< HEAD
      <header className="app-topbar">
        <div className="page-container topbar-menu">
          <div className="d-flex align-items-center gap-2">
            <a href="index.html" className="logo">
=======
      <header className="app-topbar bg-midnight-blue">
        <div className="page-container topbar-menu">
          <div className="d-flex align-items-center gap-2">
            <Link to="/dashboard" className="logo">
>>>>>>> repo-b/mvpGeofence
              <span className="logo-light">
                <span className="logo-lg">
                  <img src={UILogo} alt="logo"></img>
                </span>
                <span className="logo-sm">
                  <img src={UILogo} alt="small logo"></img>
                </span>
              </span>

              <span className="logo-dark">
                <span className="logo-lg">
                  <img src={UILogo} alt="dark logo"></img>
                </span>
                <span className="logo-sm">
                  <img src={UILogo} alt="small logo"></img>
                </span>
              </span>
<<<<<<< HEAD
            </a>
=======
            </Link>
>>>>>>> repo-b/mvpGeofence

            <button className="sidenav-toggle-button px-2">
              <i className="ti ti-menu-deep fs-24"></i>
            </button>

            <button
              className="topnav-toggle-button px-2"
              data-bs-toggle="collapse"
              data-bs-target="#topnav-menu-content"
            >
              <i className="ti ti-menu-deep fs-22"></i>
            </button>

            <div
              className="topbar-search text-muted d-none d-xl-flex gap-2 align-items-center"
              data-bs-toggle="modal"
              data-bs-target="#searchModal"
            >
              <i className="ti ti-search fs-18"></i>
              <span className="me-2">Search System Bases</span>
            </div>
          </div>

          <div className="d-flex align-items-center gap-2">
            <div className="topbar-item d-flex d-xl-none">
              <button
                className="topbar-link"
                data-bs-toggle="modal"
                data-bs-target="#searchModal"
                type="button"
              >
                <i className="ti ti-search fs-22"></i>
              </button>
            </div>

            <TopNotifications></TopNotifications>
            <TopApps></TopApps>
            <TopSettings></TopSettings>
            <TopUserAccount></TopUserAccount>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
