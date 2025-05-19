interface AttachGeofenceDevicesProps {
  geofenceId: string | null;
  isModalOpen: boolean;
  onClose: () => void; // Callback for when modal closes
}

export default function AttachGeofenceDevices({
  geofenceId,
  isModalOpen,
  onClose,
}: AttachGeofenceDevicesProps) {
  console.log("Geofence ID:", geofenceId);

  return (
    <div>
      {/* Button to trigger modal - now controlled by props */}
      {/* <button
        type="button"
        className="btn btn-soft-primary btn-icon btn-sm rounded-circle"
        onClick={() => {
          // This would typically be handled by parent component
          // through the isModalOpen prop
        }}
      >
        <i className="ti ti-download"></i>
      </button> */}

      {/* Modal - now properly controlled by isModalOpen */}
      <div
        className={`modal fade ${isModalOpen ? "show d-block" : ""}`}
        id="exampleModal"
        tabIndex={-1}
        aria-labelledby="exampleModalLabel"
        aria-hidden={!isModalOpen}
        style={{ backgroundColor: isModalOpen ? "rgba(0,0,0,0.5)" : "transparent" }}
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="exampleModalLabel">
                Attach Devices to Geofence
              </h1>
              <button
                type="button"
                className="btn-close"
                onClick={onClose}
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              {geofenceId ? (
                <p>Devices will be attached to geofence: {geofenceId}</p>
              ) : (
                <p>No geofence selected</p>
              )}
              {/* Add your device selection UI here */}
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
              >
                Close
              </button>
              <button type="button" className="btn btn-primary">
                Save changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}