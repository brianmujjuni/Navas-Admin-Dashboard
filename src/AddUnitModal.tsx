import React, { useState } from "react";

function AddUnitModal() {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => {
    setIsOpen(true);
  };

  // Function to close the modal
  const closeModal = () => {
    setIsOpen(false);
  };

  // Function to handle form submission
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Form submitted");
    closeModal();
  };

  return (
    <>
      {/* Button to open the modal */}

      {/* Modal */}
      <div
        id="signup-modal"
        className={`modal fade ${isOpen ? "show" : ""}`}
        tabIndex={-1} // Fixed type issue
        role="dialog"
        aria-hidden={!isOpen}
        style={{ display: isOpen ? "block" : "none" }}
      >
        <div className="modal-dialog" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Add Unit</h5>
              <button
                type="button"
                className="close"
                aria-label="Close"
                onClick={closeModal}
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <div className="modal-body">
              <form className="ps-3 pe-3" onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="username" className="form-label">
                    Name
                  </label>
                  <input
                    className="form-control"
                    type="text"
                    id="username"
                    required
                    placeholder="Michael Zenaty"
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="emailaddress" className="form-label">
                    Email address
                  </label>
                  <input
                    className="form-control"
                    type="email"
                    id="emailaddress"
                    required
                    placeholder="john@deo.com"
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="password" className="form-label">
                    Password
                  </label>
                  <input
                    className="form-control"
                    type="password"
                    required
                    id="password"
                    placeholder="Enter your password"
                  />
                </div>

                <div className="mb-3">
                  <div className="form-check">
                    <input
                      type="checkbox"
                      className="form-check-input fs-15"
                      id="customCheck1"
                    />
                    <label className="form-check-label" htmlFor="customCheck1">
                      I accept <a href="/terms">Terms and Conditions</a>
                    </label>
                  </div>
                </div>

                <div className="mb-3 text-center">
                  <button className="btn btn-primary" type="submit">
                    Sign Up Free
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Backdrop for the modal */}
      {isOpen && (
        <div className="modal-backdrop fade show" onClick={closeModal}></div>
      )}
    </>
  );
}

export default AddUnitModal;
