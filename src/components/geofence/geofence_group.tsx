import React from "react";
import GroupTable from "./group_table";

function GeofenceGroup() {
  return (
    <>
      <div className="row">
        <div className="col-md-12">
          <form className="row gy-2 gx-3 align-items-center ">
            <div className="col-md-1">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="autoSizingCheck"
                ></input>
              </div>
            </div>
            <div className="col-md-2">
              <button type="button" className="btn btn-light">
                New
              </button>
            </div>
            <div className="col-md-1 pm-1">
              <button type="button" className="btn btn-light">
                A
              </button>
            </div>
            <div className="col-md-4">
              <label className="visually-hidden" htmlFor="autoSizingSelect">
                Preference
              </label>
              <select className="form-select" id="autoSizingSelect">
                <option selected>Choose...</option>
                <option value="1">One</option>
                <option value="2">Two</option>
                <option value="3">Three</option>
              </select>
            </div>
            <div className="col-md-4">
              <label className="visually-hidden">Name</label>
              <input
                type="text"
                className="form-control"
                id="autoSizingInput"
                placeholder="search"
              ></input>
            </div>
          </form>
        </div>
        {/* geofence list */}
        <div className="col-md-12">
          <div className="card">
            <div className="card-body"></div>
            <GroupTable/>
          </div>
        </div>
      </div>
    </>
  );
}

export default GeofenceGroup;
