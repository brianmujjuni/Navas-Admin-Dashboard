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
            <div className="mb-3"><strong>Signal:</strong> {data.device_state} ({data.signal_strength})</div>
            <div><strong>Satellites:</strong> {data.data_connected_satelites}</div>
            <div><strong>Last Sync:</strong> {data.local_system_datestamp} {data.local_system_timestamp}</div>
            <div><strong>Ignition:</strong> {data.ignition_state}</div>
            <div><strong>State:</strong> {data.motion_state} ({data.state_duration})</div>
            <div><strong>Speed:</strong> {data.speed_log} KM/H</div>
            <div><strong>Fuel:</strong> {formatValue(data.fuel_level, " Ltrs")}</div>
            <div><strong>Mileage:</strong> {formatValue(data.mileage, " KM")}</div>
            <div><strong>Driver:</strong> {data.driver_id || "Unassigned"}</div>
            <div><strong>Coords:</strong> {data.data_latitude}, {data.data_longitude}</div>
            <div><strong>Location:</strong> {data.geocoded_location}</div>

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