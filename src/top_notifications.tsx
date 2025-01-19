
function TopNotifications(){

    return (
        <>
            <div className="topbar-item">
                        <div className="dropdown">
                            <button className="topbar-link dropdown-toggle drop-arrow-none" data-bs-toggle="dropdown" data-bs-offset="0,25" type="button" data-bs-auto-close="outside" aria-haspopup="false" aria-expanded="false">
                                <i className="ti ti-bell animate-ring fs-22"></i>
                                <span className="noti-icon-badge"></span>
                            </button>

                            <div className="dropdown-menu p-0 dropdown-menu-end dropdown-menu-lg" style={{ minHeight: '300px' }}>
                                <div className="p-3 border-bottom border-dashed">
                                    <div className="row align-items-center">
                                        <div className="col">
                                            <h6 className="m-0 fs-16 fw-semibold"> Notifications</h6>
                                        </div>
                                        <div className="col-auto">
                                            <div className="dropdown">
                                                <a href="layouts-horizontal.html#" className="dropdown-toggle drop-arrow-none link-dark" data-bs-toggle="dropdown" data-bs-offset="0,15" aria-expanded="false">
                                                    <i className="ti ti-settings fs-22 align-middle"></i>
                                                </a>
                                                <div className="dropdown-menu dropdown-menu-end">
                                                    
                                                    <a href="javascript:void(0);" className="dropdown-item">Mark as Read</a>
                                                    
                                                    <a href="javascript:void(0);" className="dropdown-item">Delete All</a>
                                                    
                                                    <a href="javascript:void(0);" className="dropdown-item">Do not Disturb</a>
                                                   
                                                    <a href="javascript:void(0);" className="dropdown-item">Other Settings</a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="position-relative z-2 card shadow-none rounded-0" style={{ maxHeight: '300px' }} data-simplebar>
                                 
                                    <div className="dropdown-item notification-item py-2 text-wrap active" id="notification-1">
                                        <span className="d-flex align-items-center">
                                            <span className="me-3 position-relative flex-shrink-0">
                                                <img src="assets/images/users/avatar-2.jpg" className="avatar-md rounded-circle" alt="" />
                                                <span className="position-absolute rounded-pill bg-danger notification-badge">
                                                    <i className="ti ti-message-circle"></i>
                                                    <span className="visually-hidden">unread messages</span>
                                                </span>
                                            </span>
                                            <span className="flex-grow-1 text-muted">
                                                <span className="fw-medium text-body">Glady Haid</span> commented on <span className="fw-medium text-body">paces admin status</span>
                                                <br />
                                                <span className="fs-12">25m ago</span>
                                            </span>
                                            <span className="notification-item-close">
                                                <button type="button" className="btn btn-ghost-danger rounded-circle btn-sm btn-icon" data-dismissible="#notification-1">
                                                    <i className="ti ti-x fs-16"></i>
                                                </button>
                                            </span>
                                        </span>
                                    </div>

                                    <div className="dropdown-item notification-item py-2 text-wrap" id="notification-2">
                                        <span className="d-flex align-items-center">
                                            <span className="me-3 position-relative flex-shrink-0">
                                                <img src="assets/images/users/avatar-4.jpg" className="avatar-md rounded-circle" alt="" />
                                                <span className="position-absolute rounded-pill bg-info notification-badge">
                                                    <i className="ti ti-currency-dollar"></i>
                                                    <span className="visually-hidden">unread messages</span>
                                                </span>
                                            </span>
                                            <span className="flex-grow-1 text-muted">
                                                <span className="fw-medium text-body">Tommy Berry</span> donated <span className="text-success">$100.00</span> for <span className="fw-medium text-body">Carbon removal program</span>
                                                <br />
                                                <span className="fs-12">58m ago</span>
                                            </span>
                                            <span className="notification-item-close">
                                                <button type="button" className="btn btn-ghost-danger rounded-circle btn-sm btn-icon" data-dismissible="#notification-2">
                                                    <i className="ti ti-x fs-16"></i>
                                                </button>
                                            </span>
                                        </span>
                                    </div>

                                    <div className="dropdown-item notification-item py-2 text-wrap" id="notification-3">
                                        <span className="d-flex align-items-center">
                                            <div className="avatar-md flex-shrink-0 me-3">
                                                <span className="avatar-title bg-success-subtle text-success rounded-circle fs-22">
                                                    
                                                </span>
                                            </div>
                                            <span className="flex-grow-1 text-muted">
                                                You withdraw a <span className="fw-medium text-body">$500</span> by <span className="fw-medium text-body">New York ATM</span>
                                                <br />
                                                <span className="fs-12">2h ago</span>
                                            </span>
                                            <span className="notification-item-close">
                                                <button type="button" className="btn btn-ghost-danger rounded-circle btn-sm btn-icon" data-dismissible="#notification-3">
                                                    <i className="ti ti-x fs-16"></i>
                                                </button>
                                            </span>
                                        </span>
                                    </div>

                                    <div className="dropdown-item notification-item py-2 text-wrap" id="notification-4">
                                        <span className="d-flex align-items-center">
                                            <span className="me-3 position-relative flex-shrink-0">
                                                <img src="assets/images/users/avatar-7.jpg" className="avatar-md rounded-circle" alt="" />
                                                <span className="position-absolute rounded-pill bg-secondary notification-badge">
                                                    <i className="ti ti-plus"></i>
                                                    <span className="visually-hidden">unread messages</span>
                                                </span>
                                            </span>
                                            <span className="flex-grow-1 text-muted">
                                                <span className="fw-medium text-body">Richard Allen</span> followed you in <span className="fw-medium text-body">Facebook</span>
                                                <br />
                                                <span className="fs-12">3h ago</span>
                                            </span>
                                            <span className="notification-item-close">
                                                <button type="button" className="btn btn-ghost-danger rounded-circle btn-sm btn-icon" data-dismissible="#notification-4">
                                                    <i className="ti ti-x fs-16"></i>
                                                </button>
                                            </span>
                                        </span>
                                    </div>

                                    <div className="dropdown-item notification-item py-2 text-wrap" id="notification-5">
                                        <span className="d-flex align-items-center">
                                            <span className="me-3 position-relative flex-shrink-0">
                                                <img src="assets/images/users/avatar-10.jpg" className="avatar-md rounded-circle" alt="" />
                                                <span className="position-absolute rounded-pill bg-danger notification-badge">
                                                    <i className="ti ti-heart-filled"></i>
                                                    <span className="visually-hidden">unread messages</span>
                                                </span>
                                            </span>
                                            <span className="flex-grow-1 text-muted">
                                                <span className="fw-medium text-body">Victor Collier</span> liked you recent photo in <span className="fw-medium text-body">Instagram</span>
                                                <br />
                                                <span className="fs-12">10h ago</span>
                                            </span>
                                            <span className="notification-item-close">
                                                <button type="button" className="btn btn-ghost-danger rounded-circle btn-sm btn-icon" data-dismissible="#notification-5">
                                                    <i className="ti ti-x fs-16"></i>
                                                </button>
                                            </span>
                                        </span>
                                    </div>
                                </div>

                                <div className="d-flex align-items-center justify-content-center text-center position-absolute top-0 bottom-0 start-0 end-0 z-1" style={{ height: '300px' }}>
                                    <div>
                                        
                                        <h4 className="fw-semibold mb-0 fst-italic lh-base mt-3">Hey! 👋 <br />You have no any notifications</h4>
                                    </div>
                                </div>

                                <a href="javascript:void(0);" className="dropdown-item notification-item position-fixed z-2 bottom-0 text-center text-reset text-decoration-underline link-offset-2 fw-bold notify-item border-top border-light py-2">
                                    View All
                                </a>
                            </div>
                        </div>
                    </div>
        </>
    );
}

export default TopNotifications;