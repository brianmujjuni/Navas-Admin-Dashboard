// src/components/monitoring/DeviceSidebar.tsx
// import { Preloader } from "../uis-basics/preloader";
import { DeviceData } from "./types";

interface Props {
  isOpen: boolean;
  isLoading: boolean;
  unitName: string;
  data: DeviceData | null;
  onClose: () => void;
  onLock: (imei: string) => void;
  onRestore: (imei: string) => void;
}

const formatValue = (value: string, unit?: string) => {
  const noData = ["No-Data", "No_Configuration", "Awaiting Data.."];
  return noData.includes(value) ? value : `${value}${unit || ""}`;
};

export const DeviceSidebar = ({ isOpen, isLoading, unitName, data, onClose, onLock, onRestore }: Props) => {
  if (!isOpen) return null;

  const imei = data?.data_device_imei || "";

  return (
    <div className="offcanvas offcanvas-end offcanvas-custom-top show" style={{ visibility: "visible" }}>
      {isLoading && (
        <div className="position-absolute top-0 start-0 w-100 h-100 bg-white bg-opacity-85 d-flex align-items-center justify-content-center" style={{ zIndex: 2000 }}>
          {/* <Preloader /> */}
        </div>
      )}

      <div className="offcanvas-header">
        <h4 className="mb-0">{unitName || "----------"}</h4>
        <button type="button" className="btn-close" onClick={onClose} />
      </div>

      <div className="offcanvas-body">
        {data ? (
          <>
            <div className="d-flex flex-column gap-3">
              <div className="d-flex align-items-start">
              <span className="me-3" aria-hidden>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="3"></circle>
                <path d="M19.4 15a8 8 0 1 0-14.8 0"></path>
                </svg>
              </span>
              <div>
                <div className="fw-bold">Signal</div>
                <div className="text-muted">{data.device_state} ({data.signal_strength})</div>
              </div>
              </div>

              <div className="d-flex align-items-start">
              <span className="me-3" aria-hidden>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2v6"></path>
                <path d="M5 22h14"></path>
                <path d="M7 12h10"></path>
                </svg>
              </span>
              <div>
                <div className="fw-bold">Satellites</div>
                <div className="text-muted">{data.data_connected_satelites}</div>
              </div>
              </div>

              <div className="d-flex align-items-start">
              <span className="me-3" aria-hidden>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 12h18"></path>
                <path d="M12 3v18"></path>
                </svg>
              </span>
              <div>
                <div className="fw-bold">Last Sync(Date - Time)</div>
                <div className="text-muted">{data.local_system_datestamp} {data.local_system_timestamp}</div>
              </div>
              </div>

              <div className="d-flex align-items-start">
              <span className="me-3" aria-hidden>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 11h18"></path>
                <path d="M4 7h16v10H4z"></path>
                </svg>
              </span>
              <div>
                <div className="fw-bold">Ignition</div>
                <div className="text-muted">{data.ignition_state}</div>
              </div>
              </div>

              <div className="d-flex align-items-start">
              <span className="me-3" aria-hidden>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14"></path>
                <path d="M12 5v14"></path>
                </svg>
              </span>
              <div>
                <div className="fw-bold">State</div>
                <div className="text-muted">{data.motion_state} ({data.state_duration})</div>
              </div>
              </div>

              <div className="d-flex align-items-start">
              <span className="me-3" aria-hidden>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 12h3l3-8 4 16 3-8 3 8"></path>
                </svg>
              </span>
              <div>
                <div className="fw-bold">Speed</div>
                <div className="text-muted">{data.speed_log} KM/H</div>
              </div>
              </div>

              <div className="d-flex align-items-start">
              <span className="me-3" aria-hidden>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 3h18v4H3z"></path>
                <path d="M5 21h14"></path>
                </svg>
              </span>
              <div>
                <div className="fw-bold">Fuel</div>
                <div className="text-muted">{formatValue(data.fuel_level, " Ltrs")}</div>
              </div>
              </div>

              <div className="d-flex align-items-start">
              <span className="me-3" aria-hidden>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 12h18"></path>
                <path d="M4 7h16v10H4z"></path>
                </svg>
              </span>
              <div>
                <div className="fw-bold">Mileage</div>
                <div className="text-muted">{formatValue(data.mileage, " KM")}</div>
              </div>
              </div>

              <div className="d-flex align-items-start">
              <span className="me-3" aria-hidden>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="8" r="3"></circle>
                <path d="M5.5 20a6.5 6.5 0 0 1 13 0"></path>
                </svg>
              </span>
              <div>
                <div className="fw-bold">Driver</div>
                <div className="text-muted">{data.driver_id || "Unassigned"}</div>
              </div>
              </div>

              <div className="d-flex align-items-start">
              <span className="me-3" aria-hidden>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 1 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </span>
              <div>
                <div className="fw-bold">Coordinates</div>
                <div className="text-muted">{data.data_latitude}, {data.data_longitude}</div>
              </div>
              </div>

              <div className="d-flex align-items-start">
              <span className="me-3" aria-hidden>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10v6a2 2 0 0 1-2 2H5"></path>
                <path d="M7 10V7a5 5 0 0 1 10 0v3"></path>
                </svg>
              </span>
              <div className="flex-grow-1">
                <div className="fw-bold">Location</div>
                <div className="text-muted">{data.geocoded_location}</div>
              </div>
              </div>
            </div>

            <hr />

            <div className="d-grid gap-2">
              <button className="btn btn-danger" onClick={() => onLock(imei)}>Lock Engine</button>
              <button className="btn btn-success" onClick={() => onRestore(imei)}>Restore Engine</button>
            </div>
          </>
        ) : (
          <p className="text-muted">Waiting for device data...</p>
        )}
      </div>
    </div>
  );
};