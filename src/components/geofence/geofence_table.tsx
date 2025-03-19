import React from "react";

function GeofenceTable() {
  return (
    <>
      <div className="table-responsive">
        <table className="table table-hover text-nowrap mb-">
          <thead className="bg-light-subtle">
            <tr>
              <th>&nbsp;&nbsp;</th>
              <th>&nbsp;&nbsp;</th>
              <th>Report Logs</th>
              <th>&nbsp;&nbsp;</th>
              <th className="text-center">&nbsp;&nbsp;</th>
              <th className="text-center">&nbsp;&nbsp;</th>
              <th className="text-center">&nbsp;&nbsp;</th>
              <th className="text-center">&nbsp;&nbsp;</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    value=""
                    id="flexCheckDefault"
                  ></input>
                </div>
              </td>
              <td>
                <div className="form-check">
                  <input
                    className="form-radio-input"
                    type="radio"
                    value=""
                    id="flexCheckDefault"
                  ></input>
                </div>
              </td>
              <td>AFRICA OIL PETROL Station Bwaise</td>

              <td className="pe-3">
                <div className="hstack gap-1 justify-content-between">
                  <a
                    href="javascript:void(0);"
                    className="btn btn-soft-danger btn-icon btn-sm rounded-circle"
                  >
                    {" "}
                    <i className="ti ti-download"></i>
                  </a>
                  <a
                    href="javascript:void(0);"
                    className="btn btn-soft-danger btn-icon btn-sm rounded-circle"
                  >
                    {" "}
                    <i className="ti ti-download"></i>
                  </a>
                  <a
                    href="javascript:void(0);"
                    className="btn btn-soft-danger btn-icon btn-sm rounded-circle"
                  >
                    {" "}
                    <i className="ti ti-download"></i>
                  </a>
                  <a
                    href="javascript:void(0);"
                    className="btn btn-soft-danger btn-icon btn-sm rounded-circle"
                  >
                    {" "}
                    <i className="ti ti-layers-alt"></i>
                  </a>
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



export default GeofenceTable;



    
    // "account_type": "service_provider",
    // "assigned_role": "super_admin",
    // "email": "ericdevhart@gmail.com",
    // "password": "password",
    // "root_account": "sentinel",
    // "author": "santripe_0001",
    // "billing_type": "per_month"