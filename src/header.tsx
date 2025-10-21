import UILogo from "./assets/images/2-no.png";
import TopUserAccount from "./top_user_account";
import TopNotifications from "./top_notifications";
import TopApps from "./top_apps";
import TopSettings from "./top_settings";
import { Link } from "react-router-dom";
import Image from "react-bootstrap/Image";

function Header() {
  return (
    <>
      <header className="app-topbar bg-midnight-blue">
        <div className="page-container topbar-menu">
          <div className="d-flex align-items-center gap-2 ">
            <Link to="/dashboard" className="logo">
              <div className="mt-2 mr-4">
                <Image
                  src={UILogo}
                  alt="Oliwa"
                  height={100}
                  width={100} // Ensure width = height for a perfect circle
                  roundedCircle
                  className="shadow "
                />
              </div>
            </Link>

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

            {/* <TopNotifications></TopNotifications> */}
            {/* <TopApps></TopApps> */}
            <TopSettings></TopSettings>
            <TopUserAccount></TopUserAccount>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
