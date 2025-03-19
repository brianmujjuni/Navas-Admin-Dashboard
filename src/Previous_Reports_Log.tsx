function PreviousReportsLog() {
  return (
    <>
      {/* <div className="card-header d-flex align-items-center justify-content-between border-bottom border-light">
        <h4 className="header-title">Report Logs</h4>
      </div> */}
      <div className="table-responsive">
        <table className="table table-hover text-nowrap mb-">
          <thead className="bg-light-subtle">
            <tr>
              <th>Report Logs</th>
              <th>&nbsp;&nbsp;</th>
              <th className="text-center" style={{ width: "160px;" }}>
                &nbsp;&nbsp;
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#19HHJA8829222</td>
              <td>Trips Report</td>
              <td className="pe-3">
                <div className="hstack gap-1 justify-content-end">
                  <a
                    href="javascript:void(0);"
                    className="btn btn-soft-danger btn-icon btn-sm rounded-circle"
                  >
                    {" "}
                    <i className="ti ti-download"></i>
                  </a>
                </div>
              </td>
            </tr>
            <tr>
              <td>#19HHJA8829222</td>
              <td>Trips Report</td>
              <td className="pe-3">
                <div className="hstack gap-1 justify-content-end">
                  <a
                    href="javascript:void(0);"
                    className="btn btn-soft-danger btn-icon btn-sm rounded-circle"
                  >
                    {" "}
                    <i className="ti ti-download"></i>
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
