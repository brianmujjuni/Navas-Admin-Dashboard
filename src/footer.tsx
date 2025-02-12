import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <div className="page-container">
        <div className="row">
          <div className="col-md-6 text-center text-md-start">
            {new Date().getFullYear()} &copy; 3D SERVICES™ - all rights reserved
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
  );
}

export default Footer;
