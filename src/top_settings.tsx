function TopSettings() {
  return (
    <>
      <div className="topbar-item d-none d-sm-flex">
        <button
          className="topbar-link"
          data-bs-toggle="offcanvas"
          data-bs-target="#theme-settings-offcanvas"
          type="button"
        >
          <i className="ti ti-settings fs-22"></i>
        </button>
      </div>
    </>
  );
}

export default TopSettings;
