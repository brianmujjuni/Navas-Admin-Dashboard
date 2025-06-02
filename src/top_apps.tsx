function TopApps() {
  return (
    <>
      <div className="topbar-item d-none d-sm-flex">
        <div className="dropdown">
          <button
            className="topbar-link dropdown-toggle drop-arrow-none"
            data-bs-toggle="dropdown"
            data-bs-offset="0,25"
            type="button"
            aria-haspopup="false"
            aria-expanded="false"
          >
            <i className="ti ti-apps fs-22"></i>
          </button>
          <div className="dropdown-menu dropdown-menu-end dropdown-menu-lg p-0">
            <div className="p-2">
              <div className="row g-0">
                <div className="col">
                  <a
                    className="dropdown-icon-item"
                    href="layouts-horizontal.html#"
                  >
                    <img src="assets/images/brands/slack.svg" alt="slack"></img>
                    <span>Slack</span>
                  </a>
                </div>
                <div className="col">
                  <a
                    className="dropdown-icon-item"
                    href="layouts-horizontal.html#"
                  >
                    <img
                      src="assets/images/brands/gitlab.svg"
                      alt="Github"
                    ></img>
                    <span>Gitlab</span>
                  </a>
                </div>
                <div className="col">
                  <a
                    className="dropdown-icon-item"
                    href="layouts-horizontal.html#"
                  >
                    <img
                      src="assets/images/brands/dribbble.svg"
                      alt="dribbble"
                    ></img>
                    <span>Dribbble</span>
                  </a>
                </div>
              </div>

              <div className="row g-0">
                <div className="col">
                  <a
                    className="dropdown-icon-item"
                    href="layouts-horizontal.html#"
                  >
                    <img
                      src="assets/images/brands/bitbucket.svg"
                      alt="bitbucket"
                    ></img>
                    <span>Bitbucket</span>
                  </a>
                </div>
                <div className="col">
                  <a
                    className="dropdown-icon-item"
                    href="layouts-horizontal.html#"
                  >
                    <img
                      src="assets/images/brands/dropbox.svg"
                      alt="dropbox"
                    ></img>
                    <span>Dropbox</span>
                  </a>
                </div>
                <div className="col">
                  <a
                    className="dropdown-icon-item"
                    href="layouts-horizontal.html#"
                  >
                    <img
                      src="assets/images/brands/google-cloud.svg"
                      alt="G Suite"
                    ></img>
                    <span>G Cloud</span>
                  </a>
                </div>
              </div>

              <div className="row g-0">
                <div className="col">
                  <a
                    className="dropdown-icon-item"
                    href="layouts-horizontal.html#"
                  >
                    <img
                      src="assets/images/brands/aws.svg"
                      alt="bitbucket"
                    ></img>
                    <span>AWS</span>
                  </a>
                </div>
                <div className="col">
                  <a
                    className="dropdown-icon-item"
                    href="layouts-horizontal.html#"
                  >
                    <img
                      src="assets/images/brands/digital-ocean.svg"
                      alt="dropbox"
                    ></img>
                    <span>Server</span>
                  </a>
                </div>
                <div className="col">
                  <a
                    className="dropdown-icon-item"
                    href="layouts-horizontal.html#"
                  >
                    <img
                      src="assets/images/brands/bootstrap.svg"
                      alt="G Suite"
                    ></img>
                    <span>Bootstrap</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default TopApps;
