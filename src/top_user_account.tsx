import UserAvatar from "./assets/images/user-avatar.png";

function TopUserAccount () {

    return (
        <>
            <div className="topbar-item nav-user">
                        <div className="dropdown">
                            <a className="topbar-link dropdown-toggle drop-arrow-none px-2" data-bs-toggle="dropdown" data-bs-offset="0,19" type="button" aria-haspopup="false" aria-expanded="false">
                                <img src={UserAvatar} width="32" className="rounded-circle me-lg-2 d-flex" alt="user-image"></img>
                                    <span className="d-lg-flex flex-column gap-1 d-none">
                                        <h5 className="my-0">Eric Lukyamuzi</h5>
                                        <h6 className="my-0 fw-normal">System Super Administrator</h6>
                                    </span>
                                    <i className="ti ti-chevron-down d-none d-lg-block align-middle ms-2"></i>
                              </a>
                            <div className="dropdown-menu dropdown-menu-end">
                              
                                <div className="dropdown-header noti-title">
                                    <h6 className="text-overflow m-0">Actions</h6>
                                </div>

                                <a href="javascript:void(0);" className="dropdown-item">
                                    <i className="ti ti-user-hexagon me-1 fs-17 align-middle"></i>
                                    <span className="align-middle">My Account</span>
                                </a>

                                <a href="javascript:void(0);" className="dropdown-item">
                                    <i className="ti ti-settings me-1 fs-17 align-middle"></i>
                                    <span className="align-middle">Settings</span>
                                </a>

                                <a href="javascript:void(0);" className="dropdown-item">
                                    <i className="ti ti-lifebuoy me-1 fs-17 align-middle"></i>
                                    <span className="align-middle">Support</span>
                                </a>

                                <div className="dropdown-divider"></div>

                                <a href="javascript:void(0);" className="dropdown-item">
                                    <i className="ti ti-lock-square-rounded me-1 fs-17 align-middle"></i>
                                    <span className="align-middle">Lock Screen</span>
                                </a>

                                <a href="javascript:void(0);" className="dropdown-item active fw-semibold text-danger">
                                    <i className="ti ti-logout me-1 fs-17 align-middle"></i>
                                    <span className="align-middle">Sign Out</span>
                                </a>
                            </div>
                        </div>
                    </div>
        </>
    );
}

export default TopUserAccount;