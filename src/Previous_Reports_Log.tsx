function PreviousReportsLog() {
  return (
    <>
      <div className="card-header d-flex align-items-center justify-content-between border-bottom border-light">
        <h4 className="header-title">Report Logs</h4>
      </div>
      <div className="table-responsive">
        <table className="table table-hover text-nowrap mb-">
          <thead className="bg-light-subtle">
            <tr>
              <th className="ps-3" style={{ width: "50px;" }}>
                <input
                  type="checkbox"
                  className="form-check-input"
                  id="customCheck1"
                />
              </th>
              <th>Staff Name</th>
              <th>Title/Position</th>
              <th>Department</th>
              <th>Contact Information</th>
              <th>Phone Number</th>
              <th>Special Notes</th>
              <th className="text-center" style={{ width: "120px;" }}>
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="ps-3">
                <input
                  type="checkbox"
                  className="form-check-input"
                  id="customCheck2"
                />
              </td>
              <td>
                <img
                  src="assets/images/users/avatar-3.jpg"
                  className="avatar-sm rounded-circle me-2"
                  alt="..."
                />
                <a
                  href="apps-hospital-staffs.html#!"
                  className="text-dark fw-medium"
                >
                  Dr. James D. Roger
                </a>
              </td>
              <td>Chief of Surgery / CHO</td>
              <td>Cardiology</td>
              <td>jamesdroger@armyspy.com</td>
              <td>+96 303-975-3491</td>
              <td>Specializes in robotics </td>
              <td className="pe-3">
                <div className="hstack gap-1 justify-content-end">
                  <a
                    href="javascript:void(0);"
                    className="btn btn-soft-primary btn-icon btn-sm rounded-circle"
                  >
                    {" "}
                    <i className="ti ti-eye"></i>
                  </a>
                  <a
                    href="javascript:void(0);"
                    className="btn btn-soft-success btn-icon btn-sm rounded-circle"
                  >
                    {" "}
                    <i className="ti ti-edit fs-16"></i>
                  </a>
                  <a
                    href="javascript:void(0);"
                    className="btn btn-soft-danger btn-icon btn-sm rounded-circle"
                  >
                    {" "}
                    <i className="ti ti-trash"></i>
                  </a>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

export default PreviousReportsLog;
