
const Dashboard = () =>(
    <div className="wrapper">
        <header className="app-topbar">
            <div className="page-container topbar-menu">
                <div className="d-flex align-items-center gap-2">
                    <a href="index.html" className="logo">
                        <span className="logo-light">
                            <span className="logo-lg"><img src="assets/images/logo.png" alt="logo"></img></span>
                            <span className="logo-sm"><img src="assets/images/logo-sm.png" alt="small logo"></img></span>
                        </span>

                        <span className="logo-dark">
                            <span className="logo-lg"><img src="assets/images/logo-dark.png" alt="dark logo"></img></span>
                            <span className="logo-sm"><img src="assets/images/logo-sm.png" alt="small logo"></img></span>
                        </span>
                    </a>

                    <button className="sidenav-toggle-button px-2">
                        <i className="ti ti-menu-deep fs-24"></i>
                    </button>

                    <button className="topnav-toggle-button px-2" data-bs-toggle="collapse" data-bs-target="#topnav-menu-content">
                        <i className="ti ti-menu-deep fs-22"></i>
                    </button>

                    <div className="topbar-search text-muted d-none d-xl-flex gap-2 align-items-center" data-bs-toggle="modal" data-bs-target="#searchModal">
                        <i className="ti ti-search fs-18"></i>
                        <span className="me-2">Search something..</span>
                        <span className="ms-auto fw-medium">⌘K</span>
                    </div>

                    <div className="topbar-item d-none d-md-flex">
                        <div className="dropdown">
                            <a href="layouts-horizontal.html" className="topbar-link btn btn-link px-2 dropdown-toggle drop-arrow-none fw-medium" data-bs-toggle="dropdown" data-bs-trigger="hover" data-bs-offset="0,17" aria-haspopup="false" aria-expanded="false">
                                Pages <i className="ti ti-chevron-down ms-1"></i>
                            </a>

                            <div className="dropdown-menu dropdown-menu-xxl p-0">
                                <div className="row g-0">
                                    <div className="col-md-4">
                                        <div className="p-3">
                                            <h5 className="mb-2 fw-semibold">UI Components</h5>
                                            <ul className="list-unstyled megamenu-list">
                                                <li>
                                                    <a href="layouts-horizontal.html#!">Widgets</a>
                                                </li>
                                                <li>
                                                    <a href="extended-dragula.html">Dragula</a>
                                                </li>
                                                <li>
                                                    <a href="ui-dropdowns.html">Dropdowns</a>
                                                </li>
                                                <li>
                                                    <a href="extended-ratings.html">Ratings</a>
                                                </li>
                                                <li>
                                                    <a href="extended-sweetalerts.html">Sweet Alerts</a>
                                                </li>
                                                <li>
                                                    <a href="extended-scrollbar.html">Scrollbar</a>
                                                </li>
                                                <li>
                                                    <a href="form-range-slider.html">Range Slider</a>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>

                                    <div className="col-md-4">
                                        <div className="p-3">
                                            <h5 className="mb-2 fw-semibold">Applications</h5>
                                            <ul className="list-unstyled megamenu-list">
                                                <li>
                                                    <a href="apps-ecommerce-products.html">eCommerce Pages</a>
                                                </li>
                                                <li>
                                                    <a href="apps-hospital-doctors.html">Hospital</a>
                                                </li>
                                                <li>
                                                    <a href="apps-email.html">Email</a>
                                                </li>
                                                <li>
                                                    <a href="apps-calendar.html">Calendar</a>
                                                </li>
                                                <li>
                                                    <a href="https://coderthemes.com/osen/layouts/apps-kanban.html">Kanban Board</a>
                                                </li>
                                                <li>
                                                    <a href="apps-invoices.html">Invoice Management</a>
                                                </li>
                                                <li>
                                                    <a href="pages-pricing.html">Pricing</a>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>

                                    <div className="col-md-4 bg-light bg-opacity-50">
                                        <div className="p-3">
                                            <h5 className="mb-2 fw-semibold">Extra Pages</h5>
                                            <ul className="list-unstyled megamenu-list">
                                                <li>
                                                    <a href="javascript:void(0);">Left Sidebar with User</a>
                                                </li>
                                                <li>
                                                    <a href="javascript:void(0);">Menu Collapsed</a>
                                                </li>
                                                <li>
                                                    <a href="javascript:void(0);">Small Left Sidebar</a>
                                                </li>
                                                <li>
                                                    <a href="javascript:void(0);">New Header Style</a>
                                                </li>
                                                <li>
                                                    <a href="javascript:void(0);">My Account</a>
                                                </li>
                                                <li>
                                                    <a href="pages-coming-soon.html">Maintenance & Coming Soon</a>
                                                </li>
                                            </ul>
                                        </div> 
                                    </div> 
                                </div> 
                            </div> 
                        </div>
                    </div> 
                </div>

                <div className="d-flex align-items-center gap-2">

                    
                    <div className="topbar-item d-flex d-xl-none">
                        <button className="topbar-link" data-bs-toggle="modal" data-bs-target="#searchModal" type="button">
                            <i className="ti ti-search fs-22"></i>
                        </button>
                    </div>

                   
                    <div className="topbar-item">
                        <div className="dropdown">
                            <button className="topbar-link" data-bs-toggle="dropdown" data-bs-offset="0,25" type="button" aria-haspopup="false" aria-expanded="false">
                                <img src="assets/images/flags/us.svg" alt="user-image" className="w-100 rounded" height="18" id="selected-language-image"></img>
                                </button>

                            <div className="dropdown-menu dropdown-menu-end">
                                
                                <a href="javascript:void(0);" className="dropdown-item" data-translator-lang="en">
                                    <img src="assets/images/flags/us.svg" alt="user-image" className="me-1 rounded" height="18" data-translator-image></img> <span className="align-middle">English</span>
                                    </a>

                                
                                <a href="javascript:void(0);" className="dropdown-item" data-translator-lang="hi">
                                    <img src="assets/images/flags/in.svg" alt="user-image" className="me-1 rounded" height="18" data-translator-image></img> <span className="align-middle">Hindi</span>
                                    </a>

                                
                                <a href="javascript:void(0);" className="dropdown-item">
                                    <img src="assets/images/flags/de.svg" alt="user-image" className="me-1 rounded" height="18"></img> <span className="align-middle">German</span>
                                    </a>

                                
                                <a href="javascript:void(0);" className="dropdown-item">
                                    <img src="assets/images/flags/it.svg" alt="user-image" className="me-1 rounded" height="18"></img> <span className="align-middle">Italian</span>
                                    </a>

                                
                                <a href="javascript:void(0);" className="dropdown-item">
                                    <img src="assets/images/flags/es.svg" alt="user-image" className="me-1 rounded" height="18"></img> <span className="align-middle">Spanish</span>
                                    </a>

                                
                                <a href="javascript:void(0);" className="dropdown-item">
                                    <img src="assets/images/flags/ru.svg" alt="user-image" className="me-1 rounded" height="18"></img> <span className="align-middle">Russian</span>
                                    </a>

                            </div>
                        </div>
                    </div>

                    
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

                    <div className="topbar-item d-none d-sm-flex">
                        <div className="dropdown">
                            <button className="topbar-link dropdown-toggle drop-arrow-none" data-bs-toggle="dropdown" data-bs-offset="0,25" type="button" aria-haspopup="false" aria-expanded="false">
                                <i className="ti ti-apps fs-22"></i>
                            </button>
                            <div className="dropdown-menu dropdown-menu-end dropdown-menu-lg p-0">
                                <div className="p-2">
                                    <div className="row g-0">
                                        <div className="col">
                                            <a className="dropdown-icon-item" href="layouts-horizontal.html#">
                                                <img src="assets/images/brands/slack.svg" alt="slack"></img>
                                                    <span>Slack</span>
                                                </a>
                                        </div>
                                        <div className="col">
                                            <a className="dropdown-icon-item" href="layouts-horizontal.html#">
                                                <img src="assets/images/brands/gitlab.svg" alt="Github"></img>
                                                    <span>Gitlab</span>
                                                </a>
                                        </div>
                                        <div className="col">
                                            <a className="dropdown-icon-item" href="layouts-horizontal.html#">
                                                <img src="assets/images/brands/dribbble.svg" alt="dribbble"></img>
                                                    <span>Dribbble</span>
                                                </a>
                                        </div>
                                    </div>

                                    <div className="row g-0">
                                        <div className="col">
                                            <a className="dropdown-icon-item" href="layouts-horizontal.html#">
                                                <img src="assets/images/brands/bitbucket.svg" alt="bitbucket"></img>
                                                    <span>Bitbucket</span>
                                                </a>
                                        </div>
                                        <div className="col">
                                            <a className="dropdown-icon-item" href="layouts-horizontal.html#">
                                                <img src="assets/images/brands/dropbox.svg" alt="dropbox"></img>
                                                    <span>Dropbox</span>
                                                </a>
                                        </div>
                                        <div className="col">
                                            <a className="dropdown-icon-item" href="layouts-horizontal.html#">
                                                <img src="assets/images/brands/google-cloud.svg" alt="G Suite"></img>
                                                    <span>G Cloud</span>
                                              </a>
                                        </div>
                                    </div>

                                    <div className="row g-0">
                                        <div className="col">
                                            <a className="dropdown-icon-item" href="layouts-horizontal.html#">
                                                <img src="assets/images/brands/aws.svg" alt="bitbucket"></img>
                                                    <span>AWS</span>
                                                </a>
                                        </div>
                                        <div className="col">
                                            <a className="dropdown-icon-item" href="layouts-horizontal.html#">
                                                <img src="assets/images/brands/digital-ocean.svg" alt="dropbox"></img>
                                                    <span>Server</span>
                                                </a>
                                        </div>
                                        <div className="col">
                                            <a className="dropdown-icon-item" href="layouts-horizontal.html#">
                                                <img src="assets/images/brands/bootstrap.svg" alt="G Suite"></img>
                                                    <span>Bootstrap</span>
                                                </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="topbar-item d-none d-sm-flex">
                        <button className="topbar-link" data-bs-toggle="offcanvas" data-bs-target="#theme-settings-offcanvas" type="button">
                            <i className="ti ti-settings fs-22"></i>
                        </button>
                    </div>

                    <div className="topbar-item d-none d-sm-flex">
                        <button className="topbar-link" id="light-dark-mode" type="button">
                            <i className="ti ti-moon fs-22"></i>
                        </button>
                    </div>

                    <div className="topbar-item nav-user">
                        <div className="dropdown">
                            <a className="topbar-link dropdown-toggle drop-arrow-none px-2" data-bs-toggle="dropdown" data-bs-offset="0,19" type="button" aria-haspopup="false" aria-expanded="false">
                                <img src="assets/images/users/avatar-1.jpg" width="32" className="rounded-circle me-lg-2 d-flex" alt="user-image"></img>
                                    <span className="d-lg-flex flex-column gap-1 d-none">
                                        <h5 className="my-0">Dhanoo K.</h5>
                                        <h6 className="my-0 fw-normal">Premium</h6>
                                    </span>
                                    <i className="ti ti-chevron-down d-none d-lg-block align-middle ms-2"></i>
                              </a>
                            <div className="dropdown-menu dropdown-menu-end">
                              
                                <div className="dropdown-header noti-title">
                                    <h6 className="text-overflow m-0">Welcome !</h6>
                                </div>

                                <a href="javascript:void(0);" className="dropdown-item">
                                    <i className="ti ti-user-hexagon me-1 fs-17 align-middle"></i>
                                    <span className="align-middle">My Account</span>
                                </a>

                                <a href="javascript:void(0);" className="dropdown-item">
                                    <i className="ti ti-wallet me-1 fs-17 align-middle"></i>
                                    <span className="align-middle">Wallet : <span className="fw-semibold">$985.25</span></span>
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
                </div>
            </div>
        </header>
   
        <div className="modal fade" id="searchModal" tabIndex={-1} aria-labelledby="searchModalLabel" aria-hidden="true">
            <div className="modal-dialog modal-lg">
                <div className="modal-content bg-transparent">
                    <div className="card mb-1">
                        <div className="px-3 py-2 d-flex flex-row align-items-center" id="top-search">
                            <i className="ti ti-search fs-22"></i>
                            <input type="search" className="form-control border-0" id="search-modal-input" placeholder="Search for actions, people,"></input>
                                <button type="button" className="btn p-0" data-bs-dismiss="modal" aria-label="Close">[esc]</button>
                            </div>
                    </div>
                </div>
            </div>
        </div>

        <header className="topnav">
            <nav className="navbar navbar-expand-lg">
                <nav className="page-container">
                    <div className="collapse navbar-collapse" id="topnav-menu-content">
                        <ul className="navbar-nav">
                            <li className="nav-item dropdown hover-dropdown">
                                <a className="nav-link dropdown-toggle drop-arrow-none" href="layouts-horizontal.html#" id="topnav-dashboards" data-bs-toggle="dropdown" role="button" aria-haspopup="true" aria-expanded="false">
                                    <span className="menu-icon"><i className="ti ti-dashboard"></i></span>
                                    <span className="menu-text"> Dashboards </span>
                                    <div className="menu-arrow"></div>
                                </a>
                                <div className="dropdown-menu" aria-labelledby="topnav-dashboards">
                                    <a href="index.html" className="dropdown-item">Sales</a>
                                    <a href="dashboard-clinic.html" className="dropdown-item">Clinic</a>
                                    <a href="dashboard-wallet.html" className="dropdown-item">eWallet</a>
                                </div>
                            </li>

                            <li className="nav-item dropdown hover-dropdown">
                                <a className="nav-link dropdown-toggle drop-arrow-none" href="layouts-horizontal.html#" id="topnav-apps" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                    <span className="menu-icon"><i className="ti ti-apps"></i></span>
                                    <span className="menu-text">Apps</span>
                                    <div className="menu-arrow"></div>
                                </a>
                                <div className="dropdown-menu" aria-labelledby="topnav-apps">
                                    <a href="apps-chat.html" className="dropdown-item">Chat</a>
                                    <a href="apps-calendar.html" className="dropdown-item">Calendar</a>
                                    <a href="apps-email.html" className="dropdown-item">Email</a>
                                    <a href="apps-file-manager.html" className="dropdown-item">File Manager</a>
                                    <div className="dropdown hover-dropdown">
                                        <a className="dropdown-item dropdown-toggle drop-arrow-none" href="layouts-horizontal.html#" id="topnav-hospital" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                            Hospital
                                            <div className="menu-arrow"></div>
                                        </a>
                                        <div className="dropdown-menu" aria-labelledby="topnav-hospital">
                                            <a href="apps-hospital-doctors.html" className="dropdown-item">Doctors</a>
                                            <a href="apps-hospital-doctor-details.html" className="dropdown-item">Doctor Details</a>
                                            <a href="apps-hospital-add-doctors.html" className="dropdown-item">Add Doctors</a>
                                            <a href="apps-hospital-patients.html" className="dropdown-item">Patients</a>
                                            <a href="apps-hospital-patient-details.html" className="dropdown-item">Patient Details</a>
                                            <a href="apps-hospital-add-patients.html" className="dropdown-item">Add Patients</a>
                                            <a href="apps-hospital-appointments.html" className="dropdown-item">Appointments</a>
                                            <a href="apps-hospital-payments.html" className="dropdown-item">Payments</a>
                                            <a href="apps-hospital-departments.html" className="dropdown-item">Departments</a>
                                            <a href="apps-hospital-reviews.html" className="dropdown-item">Reviews</a>
                                            <a href="apps-hospital-contacts.html" className="dropdown-item">Hospital Contacts</a>
                                            <a href="apps-hospital-staffs.html" className="dropdown-item">Staffs</a>
                                        </div>
                                    </div>
                                    <div className="dropdown hover-dropdown">
                                        <a className="dropdown-item dropdown-toggle drop-arrow-none" href="layouts-horizontal.html#" id="topnav-ecommerce" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                            Ecommerce
                                            <div className="menu-arrow"></div>
                                        </a>
                                        <div className="dropdown-menu" aria-labelledby="topnav-ecommerce">
                                            <a href="apps-ecommerce-products.html" className="dropdown-item">Products</a>
                                            <a href="apps-ecommerce-products-grid.html" className="dropdown-item">Products Grid</a>
                                            <a href="apps-ecommerce-product-details.html" className="dropdown-item">Product Details</a>
                                            <a href="apps-ecommerce-products-add.html" className="dropdown-item">Add Products</a>
                                            <a href="apps-ecommerce-categories.html" className="dropdown-item">Categories</a>
                                            <a href="apps-ecommerce-orders.html" className="dropdown-item">Orders</a>
                                            <a href="apps-ecommerce-order-details.html" className="dropdown-item">Order Details</a>
                                            <a href="apps-ecommerce-customers.html" className="dropdown-item">Customers</a>
                                            <a href="apps-ecommerce-sellers.html" className="dropdown-item">Sellers</a>
                                        </div>
                                    </div>
                                    <div className="dropdown hover-dropdown">
                                        <a className="dropdown-item dropdown-toggle drop-arrow-none" href="layouts-horizontal.html#" id="topnav-project" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                            Projects
                                            <div className="menu-arrow"></div>
                                        </a>
                                        <div className="dropdown-menu" aria-labelledby="topnav-project">
                                            <a href="https://coderthemes.com/osen/layouts/apps-projects-list.html" className="dropdown-item">List</a>
                                            <a href="https://coderthemes.com/osen/layouts/apps-projects-details.html" className="dropdown-item">Details</a>
                                            <a href="https://coderthemes.com/osen/layouts/apps-projects-gantt.html" className="dropdown-item">Gantt</a>
                                            <a href="https://coderthemes.com/osen/layouts/apps-projects-add.html" className="dropdown-item">Create Project</a>
                                        </div>
                                    </div>
                                    <a href="https://coderthemes.com/osen/layouts/apps-social-feed.html" className="dropdown-item">Social Feed</a>
                                    <div className="dropdown hover-dropdown">
                                        <a className="dropdown-item dropdown-toggle drop-arrow-none" href="layouts-horizontal.html#" id="topnav-tasks" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                            Invoice
                                            <div className="menu-arrow"></div>
                                        </a>
                                        <div className="dropdown-menu" aria-labelledby="topnav-tasks">
                                            <a href="apps-invoices.html" className="dropdown-item">Invoices</a>
                                            <a href="apps-invoice-details.html" className="dropdown-item">View Invoice</a>
                                            <a href="apps-invoice-create.html" className="dropdown-item">Create Invoice</a>
                                        </div>
                                    </div>
                                </div>
                            </li>

                            <li className="nav-item dropdown hover-dropdown">
                                <a className="nav-link dropdown-toggle drop-arrow-none" href="layouts-horizontal.html#" id="topnav-pages" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                    <span className="menu-icon"><i className="ti ti-file-description"></i></span>
                                    <span className="menu-text">Pages</span>
                                    <div className="menu-arrow"></div>
                                </a>
                                <div className="dropdown-menu" aria-labelledby="topnav-pages">
                                    <div className="dropdown hover-dropdown">
                                        <a className="dropdown-item dropdown-toggle drop-arrow-none" href="layouts-horizontal.html#" id="topnav-auth" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                            Authentication <div className="menu-arrow"></div>
                                        </a>
                                        <div className="dropdown-menu" aria-labelledby="topnav-auth">
                                            <a href="auth-login.html" className="dropdown-item">Login</a>
                                            <a href="auth-register.html" className="dropdown-item">Register</a>
                                            <a href="auth-logout.html" className="dropdown-item">Logout</a>
                                            <a href="auth-recoverpw.html" className="dropdown-item">Recover Password</a>
                                            <a href="auth-createpw.html" className="dropdown-item">Create Password</a>
                                            <a href="auth-lock-screen.html" className="dropdown-item">Lock Screen</a>
                                            <a href="auth-confirm-mail.html" className="dropdown-item">Confirm Mail</a>
                                            <a href="auth-login-pin.html" className="dropdown-item">Login with PIN</a>
                                            <a href="auth-2fa.html" className="dropdown-item">2FA</a>
                                            <a href="auth-account-deactivation.html" className="dropdown-item">Account Deactivation</a>
                                        </div>
                                    </div>
                                    <div className="dropdown hover-dropdown">
                                        <a className="dropdown-item dropdown-toggle drop-arrow-none" href="layouts-horizontal.html#" id="topnav-error" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                            Error <div className="menu-arrow"></div>
                                        </a>
                                        <div className="dropdown-menu" aria-labelledby="topnav-error">
                                            <a href="error-401.html" className="dropdown-item">401 Unauthorized</a>
                                            <a href="error-400.html" className="dropdown-item">400 Bad Request</a>
                                            <a href="error-403.html" className="dropdown-item">403 Forbidden</a>
                                            <a href="error-404.html" className="dropdown-item">404 Not Found</a>
                                            <a href="error-408.html" className="dropdown-item">408 Request Timeout</a>
                                            <a href="error-500.html" className="dropdown-item">500 Internal Server</a>
                                            <a href="error-501.html" className="dropdown-item">501 Not Implemented</a>
                                            <a href="error-502.html" className="dropdown-item">502 Service Overloaded</a>
                                            <a href="error-service-unavailable.html" className="dropdown-item">Service Unavailable</a>
                                            <a href="error-404-alt.html" className="dropdown-item">Error 404 Alt</a>
                                        </div>
                                    </div>
                                    <a href="pages-starter.html" className="dropdown-item">Starter Page</a>
                                    <a href="pages-faq.html" className="dropdown-item">FAQ</a>
                                    <a href="pages-pricing.html" className="dropdown-item">Pricing One</a>
                                    <a href="pages-pricing-two.html" className="dropdown-item">Pricing Two</a>
                                    <a href="pages-maintenance.html" className="dropdown-item">Maintenance</a>
                                    <a href="pages-timeline.html" className="dropdown-item">Timeline</a>
                                </div>
                            </li>

                            <li className="nav-item dropdown hover-dropdown">
                                <a className="nav-link dropdown-toggle drop-arrow-none" href="layouts-horizontal.html#" id="topnav-components" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                    <span className="menu-icon"><i className="ti ti-components"></i></span>
                                    <span className="menu-text">Components</span>
                                    <div className="menu-arrow"></div>
                                </a>
                                <div className="dropdown-menu" aria-labelledby="topnav-components">
                                    <a href="https://coderthemes.com/osen/layouts/widgets.html" className="dropdown-item">Widgets</a>
                                    <div className="dropdown hover-dropdown">
                                        <a className="dropdown-item dropdown-toggle drop-arrow-none" href="layouts-horizontal.html#" id="topnav-ui-kit" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                            Base UI 1
                                            <div className="menu-arrow"></div>
                                        </a>
                                        <div className="dropdown-menu" aria-labelledby="topnav-ui-kit">
                                            <a href="ui-accordions.html" className="dropdown-item">Accordions</a>
                                            <a href="ui-alerts.html" className="dropdown-item">Alerts</a>
                                            <a href="ui-avatars.html" className="dropdown-item">Avatars</a>
                                            <a href="ui-badges.html" className="dropdown-item">Badges</a>
                                            <a href="ui-breadcrumb.html" className="dropdown-item">Breadcrumb</a>
                                            <a href="ui-buttons.html" className="dropdown-item">Buttons</a>
                                            <a href="ui-cards.html" className="dropdown-item">Cards</a>
                                            <a href="ui-carousel.html" className="dropdown-item">Carousel</a>
                                            <a href="ui-dropdowns.html" className="dropdown-item">Dropdowns</a>
                                            <a href="ui-embed-video.html" className="dropdown-item">Embed Video</a>
                                            <a href="ui-grid.html" className="dropdown-item">Grid</a>
                                            <a href="ui-list-group.html" className="dropdown-item">List Group</a>
                                        </div>
                                    </div>
                                    <div className="dropdown hover-dropdown">
                                        <a className="dropdown-item dropdown-toggle drop-arrow-none" href="layouts-horizontal.html#" id="topnav-ui-kit2" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                            Base UI 2
                                            <div className="menu-arrow"></div>
                                        </a>
                                        <div className="dropdown-menu" aria-labelledby="topnav-ui-kit2">
                                            <a href="ui-modals.html" className="dropdown-item">Modals</a>
                                            <a href="ui-notifications.html" className="dropdown-item">Notifications</a>
                                            <a href="ui-offcanvas.html" className="dropdown-item">Offcanvas</a>
                                            <a href="ui-placeholders.html" className="dropdown-item">Placeholders</a>
                                            <a href="ui-pagination.html" className="dropdown-item">Pagination</a>
                                            <a href="ui-popovers.html" className="dropdown-item">Popovers</a>
                                            <a href="ui-progress.html" className="dropdown-item">Progress</a>
                                            <a href="https://coderthemes.com/osen/layouts/ui-ribbons.html" className="dropdown-item">Ribbons</a>
                                            <a href="ui-spinners.html" className="dropdown-item">Spinners</a>
                                            <a href="ui-tabs.html" className="dropdown-item">Tabs</a>
                                            <a href="ui-tooltips.html" className="dropdown-item">Tooltips</a>
                                            <a href="ui-links.html" className="dropdown-item">Links</a>
                                            <a href="ui-typography.html" className="dropdown-item">Typography</a>
                                            <a href="ui-utilities.html" className="dropdown-item">Utilities</a>
                                        </div>
                                    </div>
                                    <div className="dropdown hover-dropdown">
                                        <a className="dropdown-item dropdown-toggle drop-arrow-none" href="layouts-horizontal.html#" id="topnav-extended-ui" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                            Extended UI
                                            <div className="menu-arrow"></div>
                                        </a>
                                        <div className="dropdown-menu" aria-labelledby="topnav-extended-ui">
                                            <a href="extended-dragula.html" className="dropdown-item">Dragula</a>
                                            <a href="extended-sweetalerts.html" className="dropdown-item">Sweet Alerts</a>
                                            <a href="extended-ratings.html" className="dropdown-item">Ratings</a>
                                            <a href="extended-scrollbar.html" className="dropdown-item">Scrollbar</a>
                                        </div>
                                    </div>
                                    <div className="dropdown hover-dropdown">
                                        <a className="dropdown-item dropdown-toggle drop-arrow-none" href="layouts-horizontal.html#" id="topnav-forms" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                            Forms
                                            <div className="menu-arrow"></div>
                                        </a>
                                        <div className="dropdown-menu" aria-labelledby="topnav-forms">
                                            <a href="form-elements.html" className="dropdown-item">Basic Elements</a>
                                            <a href="form-inputmask.html" className="dropdown-item">Inputmask</a>
                                            <a href="form-picker.html" className="dropdown-item">Picker</a>
                                            <a href="form-select.html" className="dropdown-item">Select</a>
                                            <a href="form-range-slider.html" className="dropdown-item">Range Slider</a>
                                            <a href="form-validation.html" className="dropdown-item">Validation</a>
                                            <a href="form-wizard.html" className="dropdown-item">Wizard</a>
                                            <a href="form-fileuploads.html" className="dropdown-item">File Uploads</a>
                                            <a href="form-editors.html" className="dropdown-item">Editors</a>
                                            <a href="form-layouts.html" className="dropdown-item">Layouts</a>
                                        </div>
                                    </div>
                                    <div className="dropdown hover-dropdown">
                                        <a className="dropdown-item dropdown-toggle drop-arrow-none" href="layouts-horizontal.html#" id="topnav-charts" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                            Charts
                                            <div className="menu-arrow"></div>
                                        </a>
                                        <div className="dropdown-menu" aria-labelledby="topnav-charts">
                                            <a href="charts-apex-area.html" className="dropdown-item">Area</a>
                                            <a href="charts-apex-bar.html" className="dropdown-item">Bar</a>
                                            <a href="charts-apex-bubble.html" className="dropdown-item">Bubble</a>
                                            <a href="charts-apex-candlestick.html" className="dropdown-item">Candlestick</a>
                                            <a href="charts-apex-column.html" className="dropdown-item">Column</a>
                                            <a href="charts-apex-heatmap.html" className="dropdown-item">Heatmap</a>
                                            <a href="charts-apex-line.html" className="dropdown-item">Line</a>
                                            <a href="charts-apex-mixed.html" className="dropdown-item">Mixed</a>
                                            <a href="charts-apex-timeline.html" className="dropdown-item">Timeline</a>
                                            <a href="charts-apex-boxplot.html" className="dropdown-item">Boxplot</a>
                                            <a href="charts-apex-treemap.html" className="dropdown-item">Treemap</a>
                                            <a href="charts-apex-pie.html" className="dropdown-item">Pie</a>
                                            <a href="charts-apex-radar.html" className="dropdown-item">Radar</a>
                                            <a href="charts-apex-radialbar.html" className="dropdown-item">RadialBar</a>
                                            <a href="charts-apex-scatter.html" className="dropdown-item">Scatter</a>
                                            <a href="charts-apex-polar-area.html" className="dropdown-item">Polar Area</a>
                                            <a href="charts-apex-sparklines.html" className="dropdown-item">Sparklines</a>
                                        </div>
                                    </div>
                                    <div className="dropdown hover-dropdown">
                                        <a className="dropdown-item dropdown-toggle drop-arrow-none" href="layouts-horizontal.html#" id="topnav-tables" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                            Tables
                                            <div className="menu-arrow"></div>
                                        </a>
                                        <div className="dropdown-menu" aria-labelledby="topnav-tables">
                                            <a href="tables-basic.html" className="dropdown-item">Basic Tables</a>
                                            <a href="tables-gridjs.html" className="dropdown-item">Gridjs Tables</a>
                                        </div>
                                    </div>
                                    <div className="dropdown hover-dropdown">
                                        <a className="dropdown-item dropdown-toggle drop-arrow-none" href="layouts-horizontal.html#" id="topnav-icons" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                            Icons
                                            <div className="menu-arrow"></div>
                                        </a>
                                        <div className="dropdown-menu" aria-labelledby="topnav-icons">
                                            <a href="icons-tabler.html" className="dropdown-item">Tabler Icons</a>
                                            <a href="icons-solar.html" className="dropdown-item">Solar Design</a>
                                        </div>
                                    </div>
                                    <div className="dropdown hover-dropdown">
                                        <a className="dropdown-item dropdown-toggle drop-arrow-none" href="layouts-horizontal.html#" id="topnav-maps" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                            Maps
                                            <div className="menu-arrow"></div>
                                        </a>
                                        <div className="dropdown-menu" aria-labelledby="topnav-maps">
                                            <a href="maps-google.html" className="dropdown-item">Google Maps</a>
                                            <a href="maps-vector.html" className="dropdown-item">Vector Maps</a>
                                            <a href="maps-leaflet.html" className="dropdown-item">Leaflet Maps</a>
                                        </div>
                                    </div>
                                </div>
                            </li>

                            <li className="nav-item dropdown hover-dropdown">
                                <a className="nav-link dropdown-toggle drop-arrow-none" href="layouts-horizontal.html#" id="topnav-layouts" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                    <span className="menu-icon"><i className="ti ti-layout"></i></span>
                                    <span className="menu-text">Layouts</span>
                                    <div className="menu-arrow"></div>
                                </a>
                                <div className="dropdown-menu" aria-labelledby="topnav-layouts">
                                    <a href="index.html" className="dropdown-item" target="_blank">Vertical</a>
                                    <a href="layouts-horizontal.html" className="dropdown-item" target="_blank">Horizontal</a>
                                    <a href="layouts-detached.html" className="dropdown-item" target="_blank">Detached</a>
                                    <a href="layouts-full.html" className="dropdown-item" target="_blank">Full</a>
                                    <a href="layouts-fullscreen.html" className="dropdown-item" target="_blank">Fullscreen</a>
                                    <a href="layouts-hover.html" className="dropdown-item" target="_blank">Hover Menu</a>
                                    <a href="layouts-compact.html" className="dropdown-item" target="_blank">Compact Menu</a>
                                    <a href="layouts-icon-view.html" className="dropdown-item" target="_blank">Icon View</a>
                                </div>
                            </li>
                        </ul>
                    </div>
                </nav>
            </nav>
        </header>
        <div className="page-content">

            <div className="page-container">


                <div className="page-title-head d-flex align-items-sm-center flex-sm-row flex-column gap-2">
                    <div className="flex-grow-1">
                        <h4 className="fs-18 fw-semibold mb-0">Horizontal</h4>
                    </div>

                    <div className="text-end">
                        <ol className="breadcrumb m-0 py-0">
                            <li className="breadcrumb-item"><a href="javascript: void(0);">Osen</a></li>

                            <li className="breadcrumb-item"><a href="javascript: void(0);">Layout</a></li>

                            <li className="breadcrumb-item active">Horizontal</li>
                        </ol>
                    </div>
                </div>



                <div className="row">
                    <div className="col">
                        <div className="row row-cols-xxl-4 row-cols-md-2 row-cols-1 text-center">
                            <div className="col">
                                <div className="card">
                                    <div className="card-body">
                                        <h5 className="text-muted fs-13 text-uppercase" title="Number of Orders">Total Orders</h5>
                                        <div className="d-flex align-items-center justify-content-center gap-2 my-2 py-1">
                                            <div className="user-img fs-42 flex-shrink-0">
                                                <span className="avatar-title text-bg-primary rounded-circle fs-22">
                                                    <i className="solar:case-round-minimalistic-bold-duotone"></i>
                                                </span>
                                            </div>
                                            <h3 className="mb-0 fw-bold">687.3k</h3>
                                        </div>
                                        <p className="mb-0 text-muted">
                                            <span className="text-danger me-2"><i className="ti ti-caret-down-filled"></i> 9.19%</span>
                                            <span className="text-nowrap">Since last month</span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col">
                                <div className="card">
                                    <div className="card-body">
                                        <h5 className="text-muted fs-13 text-uppercase" title="Number of Orders">Total Returns</h5>
                                        <div className="d-flex align-items-center justify-content-center gap-2 my-2 py-1">
                                            <div className="user-img fs-42 flex-shrink-0">
                                                <span className="avatar-title text-bg-primary rounded-circle fs-22">
                                                    
                                                </span>
                                            </div>
                                            <h3 className="mb-0 fw-bold">9.62k</h3>
                                        </div>
                                        <p className="mb-0 text-muted">
                                            <span className="text-success me-2"><i className="ti ti-caret-up-filled"></i> 26.87%</span>
                                            <span className="text-nowrap">Since last month</span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col">
                                <div className="card">
                                    <div className="card-body">
                                        <h5 className="text-muted fs-13 text-uppercase" title="Number of Orders">Avg. Sales Earnings</h5>
                                        <div className="d-flex align-items-center justify-content-center gap-2 my-2 py-1">
                                            <div className="user-img fs-42 flex-shrink-0">
                                                <span className="avatar-title text-bg-primary rounded-circle fs-22">
                                                    <i className="solar:wallet-money-bold-duotone"></i>
                                                </span>
                                            </div>
                                            <h3 className="mb-0 fw-bold">$98.24 <small className="text-muted">USD</small></h3>
                                        </div>
                                        <p className="mb-0 text-muted">
                                            <span className="text-success me-2"><i className="ti ti-caret-up-filled"></i> 3.51%</span>
                                            <span className="text-nowrap">Since last month</span>
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="col">
                                <div className="card">
                                    <div className="card-body">
                                        <h5 className="text-muted fs-13 text-uppercase" title="Number of Orders">Number of Visits</h5>
                                        <div className="d-flex align-items-center justify-content-center gap-2 my-2 py-1">
                                            <div className="user-img fs-42 flex-shrink-0">
                                                <span className="avatar-title text-bg-primary rounded-circle fs-22">
                                                    <i className="solar:eye-bold-duotone"></i>
                                                </span>
                                            </div>
                                            <h3 className="mb-0 fw-bold">87.94M</h3>
                                        </div>
                                        <p className="mb-0 text-muted">
                                            <span className="text-danger me-2"><i className="ti ti-caret-down-filled"></i> 1.05%</span>
                                            <span className="text-nowrap">Since last month</span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        

                        <div className="row">
                            <div className="col-xxl-6">
                                <div className="card">
                                    <div className="d-flex card-header justify-content-between align-items-center">
                                        <h4 className="header-title">Brands Listing</h4>
                                        <a href="javascript:void(0);" className="btn btn-sm btn-light">Add Brand <i className="ti ti-plus ms-1"></i></a>
                                    </div>
                                    <div className="card-body p-0">
                                        <div className="bg-light bg-opacity-50 py-1 text-center">
                                            <p className="m-0"><b>69</b> Active brands out of <span className="fw-medium">102</span></p>
                                        </div>
                                        <div className="table-responsive">
                                            <table className="table table-custom table-centered table-sm table-nowrap table-hover mb-0">
                                                <tbody>
                                                    <tr>
                                                        <td>
                                                            <div className="d-flex align-items-center">
                                                                <div className="avatar-md flex-shrink-0 me-2">
                                                                    <span className="avatar-title bg-primary-subtle rounded-circle">
                                                                        <img src="assets/images/products/logo/logo-1.svg" alt="" height="22" />
                                                                    </span>
                                                                </div>
                                                                <div>
                                                                    <span className="text-muted fs-12">Clothing</span> <br />
                                                                    <h5 className="fs-14 mt-1">Zaroan - Brazil</h5>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td>
                                                            <span className="text-muted fs-12">Established</span>
                                                            <h5 className="fs-14 mt-1 fw-normal">Since 2020</h5>
                                                        </td>
                                                        <td>
                                                            <span className="text-muted fs-12">Stores</span> <br />
                                                            <h5 className="fs-14 mt-1 fw-normal">1.5k</h5>
                                                        </td>
                                                        <td>
                                                            <span className="text-muted fs-12">Products</span>
                                                            <h5 className="fs-14 mt-1 fw-normal">8,950</h5>
                                                        </td>
                                                        <td>
                                                            <span className="text-muted fs-12">Status</span>
                                                            <h5 className="fs-14 mt-1 fw-normal"><i className="ti ti-circle-filled fs-12 text-success"></i> Active</h5>
                                                        </td>
                                                        <td style={{ width: "30px" }}>
                                                            <div className="dropdown">
                                                                <a href="layouts-horizontal.html#" className="dropdown-toggle text-muted drop-arrow-none card-drop p-0" data-bs-toggle="dropdown" aria-expanded="false">
                                                                    <i className="ti ti-dots-vertical"></i>
                                                                </a>
                                                                <div className="dropdown-menu dropdown-menu-end">
                                                                    <a href="javascript:void(0);" className="dropdown-item">Refresh Report</a>
                                                                    <a href="javascript:void(0);" className="dropdown-item">Export Report</a>
                                                                </div>
                                                            </div>
                                                        </td>
                                                    </tr>

                                                    <tr>
                                                        <td>
                                                            <div className="d-flex align-items-center">
                                                                <div className="avatar-md flex-shrink-0 me-2">
                                                                    <span className="avatar-title bg-info-subtle rounded-circle">
                                                                        <img src="assets/images/products/logo/logo-4.svg" alt="" height="22" />
                                                                    </span>
                                                                </div>
                                                                <div>
                                                                    <span className="text-muted fs-12">Clothing</span> <br />
                                                                    <h5 className="fs-14 mt-1">Jocky-Johns - USA</h5>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td>
                                                            <span className="text-muted fs-12">Established</span>
                                                            <h5 className="fs-14 mt-1 fw-normal">Since 1985</h5>
                                                        </td>
                                                        <td>
                                                            <span className="text-muted fs-12">Stores</span> <br />
                                                            <h5 className="fs-14 mt-1 fw-normal">205</h5>
                                                        </td>
                                                        <td>
                                                            <span className="text-muted fs-12">Products</span>
                                                            <h5 className="fs-14 mt-1 fw-normal">1,258</h5>
                                                        </td>
                                                        <td>
                                                            <span className="text-muted fs-12">Status</span>
                                                            <h5 className="fs-14 mt-1 fw-normal"><i className="ti ti-circle-filled fs-12 text-success"></i> Active</h5>
                                                        </td>
                                                        <td style={{ width: "30px" }}>
                                                            <div className="dropdown">
                                                                <a href="layouts-horizontal.html#" className="dropdown-toggle text-muted drop-arrow-none card-drop p-0" data-bs-toggle="dropdown" aria-expanded="false">
                                                                    <i className="ti ti-dots-vertical"></i>
                                                                </a>
                                                                <div className="dropdown-menu dropdown-menu-end">
                                                                    <a href="javascript:void(0);" className="dropdown-item">Refresh Report</a>
                                                                    <a href="javascript:void(0);" className="dropdown-item">Export Report</a>
                                                                </div>
                                                            </div>
                                                        </td>
                                                    </tr>

                                                    <tr>
                                                        <td>
                                                            <div className="d-flex align-items-center">
                                                                <div className="avatar-md flex-shrink-0 me-2">
                                                                    <span className="avatar-title bg-secondary-subtle rounded-circle">
                                                                        <img src="assets/images/products/logo/logo-5.svg" alt="" height="22" />
                                                                        </span>
                                                                </div>
                                                                <div>
                                                                    <span className="text-muted fs-12">Lifestyle</span> <br />
                                                                    <h5 className="fs-14 mt-1">Ginne - India</h5>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td>
                                                            <span className="text-muted fs-12">Established</span>
                                                            <h5 className="fs-14 mt-1 fw-normal">Since 2001</h5>
                                                        </td>
                                                        <td>
                                                            <span className="text-muted fs-12">Stores</span> <br />
                                                            <h5 className="fs-14 mt-1 fw-normal">89</h5>
                                                        </td>
                                                        <td>
                                                            <span className="text-muted fs-12">Products</span>
                                                            <h5 className="fs-14 mt-1 fw-normal">338</h5>
                                                        </td>
                                                        <td>
                                                            <span className="text-muted fs-12">Status</span>
                                                            <h5 className="fs-14 mt-1 fw-normal"><i className="ti ti-circle-filled fs-12 text-success"></i> Active</h5>
                                                        </td>
                                                        <td style={{ width: "30px" }}>
                                                            <div className="dropdown">
                                                                <a href="layouts-horizontal.html#" className="dropdown-toggle text-muted drop-arrow-none card-drop p-0" data-bs-toggle="dropdown" aria-expanded="false">
                                                                    <i className="ti ti-dots-vertical"></i>
                                                                </a>
                                                                <div className="dropdown-menu dropdown-menu-end">
                                                                    <a href="javascript:void(0);" className="dropdown-item">Refresh Report</a>
                                                                    <a href="javascript:void(0);" className="dropdown-item">Export Report</a>
                                                                </div>
                                                            </div>
                                                        </td>
                                                    </tr>

                                                    <tr>
                                                        <td>
                                                            <div className="d-flex align-items-center">
                                                                <div className="avatar-md flex-shrink-0 me-2">
                                                                    <span className="avatar-title bg-danger-subtle rounded-circle">
                                                                        <img src="assets/images/products/logo/logo-6.svg" alt="" height="22" />
                                                                        </span>
                                                                </div>
                                                                <div>
                                                                    <span className="text-muted fs-12">Fashion</span> <br />
                                                                    <h5 className="fs-14 mt-1">DDoen - Brazil</h5>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td>
                                                            <span className="text-muted fs-12">Established</span>
                                                            <h5 className="fs-14 mt-1 fw-normal">Since 1995</h5>
                                                        </td>
                                                        <td>
                                                            <span className="text-muted fs-12">Stores</span> <br />
                                                            <h5 className="fs-14 mt-1 fw-normal">650</h5>
                                                        </td>
                                                        <td>
                                                            <span className="text-muted fs-12">Products</span>
                                                            <h5 className="fs-14 mt-1 fw-normal">6,842</h5>
                                                        </td>
                                                        <td>
                                                            <span className="text-muted fs-12">Status</span>
                                                            <h5 className="fs-14 mt-1 fw-normal"><i className="ti ti-circle-filled fs-12 text-success"></i> Active</h5>
                                                        </td>
                                                        <td style={{ width: "30px" }}>
                                                            <div className="dropdown">
                                                                <a href="layouts-horizontal.html#" className="dropdown-toggle text-muted drop-arrow-none card-drop p-0" data-bs-toggle="dropdown" aria-expanded="false">
                                                                    <i className="ti ti-dots-vertical"></i>
                                                                </a>
                                                                <div className="dropdown-menu dropdown-menu-end">
                                                                    <a href="javascript:void(0);" className="dropdown-item">Refresh Report</a>
                                                                    <a href="javascript:void(0);" className="dropdown-item">Export Report</a>
                                                                </div>
                                                            </div>
                                                        </td>
                                                    </tr>

                                                    <tr>
                                                        <td>
                                                            <div className="d-flex align-items-center">
                                                                <div className="avatar-md flex-shrink-0 me-2">
                                                                    <span className="avatar-title bg-primary-subtle rounded-circle">
                                                                        <img src="assets/images/products/logo/logo-8.svg" alt="" height="22" />
                                                                        </span>
                                                                </div>
                                                                <div>
                                                                    <span className="text-muted fs-12">Manufacturing</span> <br />
                                                                    <h5 className="fs-14 mt-1">Zoddiak - Canada</h5>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td>
                                                            <span className="text-muted fs-12">Established</span>
                                                            <h5 className="fs-14 mt-1 fw-normal">Since 1963</h5>
                                                        </td>
                                                        <td>
                                                            <span className="text-muted fs-12">Stores</span> <br />
                                                            <h5 className="fs-14 mt-1 fw-normal">109</h5>
                                                        </td>
                                                        <td>
                                                            <span className="text-muted fs-12">Products</span>
                                                            <h5 className="fs-14 mt-1 fw-normal">952</h5>
                                                        </td>
                                                        <td>
                                                            <span className="text-muted fs-12">Status</span>
                                                            <h5 className="fs-14 mt-1 fw-normal"><i className="ti ti-circle-filled fs-12 text-success"></i> Active</h5>
                                                        </td>
                                                        <td style={{ width: "30px" }}>
                                                            <div className="dropdown">
                                                                <a href="layouts-horizontal.html#" className="dropdown-toggle text-muted drop-arrow-none card-drop p-0" data-bs-toggle="dropdown" aria-expanded="false">
                                                                    <i className="ti ti-dots-vertical"></i>
                                                                </a>
                                                                <div className="dropdown-menu dropdown-menu-end">
                                                                    <a href="javascript:void(0);" className="dropdown-item">Refresh Report</a>
                                                                    <a href="javascript:void(0);" className="dropdown-item">Export Report</a>
                                                                </div>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>

                                    <div className="card-footer">
                                        <div className="align-items-center justify-content-between row text-center text-sm-start">
                                            <div className="col-sm">
                                                <div className="text-muted">
                                                    Showing <span className="fw-semibold">5</span> of <span className="fw-semibold">15</span> Results
                                                </div>
                                            </div>
                                            <div className="col-sm-auto mt-3 mt-sm-0">
                                                <ul className="pagination pagination-boxed pagination-sm mb-0 justify-content-center">
                                                    <li className="page-item disabled">
                                                        <a href="layouts-horizontal.html#" className="page-link"><i className="ti ti-chevron-left"></i></a>
                                                    </li>
                                                    <li className="page-item active">
                                                        <a href="layouts-horizontal.html#" className="page-link">1</a>
                                                    </li>
                                                    <li className="page-item">
                                                        <a href="layouts-horizontal.html#" className="page-link">2</a>
                                                    </li>
                                                    <li className="page-item">
                                                        <a href="layouts-horizontal.html#" className="page-link">3</a>
                                                    </li>
                                                    <li className="page-item">
                                                        <a href="layouts-horizontal.html#" className="page-link"><i className="ti ti-chevron-right"></i></a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </div>

                            <div className="col-xxl-6">
                                <div className="card card-h-100">
                                    <div className="card-header d-flex flex-wrap align-items-center gap-2 border-bottom border-dashed">
                                        <h4 className="header-title me-auto">Top Selling Products</h4>

                                        <div className="d-flex gap-2 justify-content-end text-end">
                                            <a href="javascript:void(0);" className="btn btn-sm btn-light">Import <i className="ti ti-download ms-1"></i></a>
                                            <a href="javascript:void(0);" className="btn btn-sm btn-primary">Export <i className="ti ti-file-export ms-1"></i></a>
                                        </div>
                                    </div>

                                    <div className="card-body p-0">
                                        <div className="table-responsive">
                                            <table className="table table-custom align-middle table-nowrap table-hover mb-0">
                                                <tbody>
                                                    <tr>
                                                        <td>
                                                            <div className="avatar-lg">
                                                                <img src="assets/images/products/p-1.png" alt="Product-1" className="img-fluid rounded-2" />
                                                                </div>
                                                        </td>
                                                        <td className="ps-0">
                                                            <h5 className="fs-14 my-1"><a href="apps-ecommerce-product-details.html" className="link-reset">ASOS High Waist Tshirt</a></h5>
                                                            <span className="text-muted fs-12">07 April 2024</span>
                                                        </td>
                                                        <td>
                                                            <h5 className="fs-14 my-1">$79.49</h5>
                                                            <span className="text-muted fs-12">Price</span>
                                                        </td>
                                                        <td>
                                                            <h5 className="fs-14 my-1">82</h5>
                                                            <span className="text-muted fs-12">Quantity</span>
                                                        </td>
                                                        <td>
                                                            <div className="d-flex align-items-center justify-content-end">
                                                                <div className="me-2">
                                                                    <h5 className="fs-14 my-1">$6,518.18</h5>
                                                                    <span className="text-muted fs-12">Amount</span>
                                                                </div>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td>
                                                            <div className="avatar-lg">
                                                                <img src="assets/images/products/p-7.png" alt="Product-1" className="img-fluid rounded-2" />
                                                                </div>
                                                        </td>
                                                        <td className="ps-0">
                                                            <h5 className="fs-14 my-1"><a href="apps-ecommerce-product-details.html" className="link-reset">Marco Single Sofa</a></h5>
                                                            <span className="text-muted fs-12">25 March 2024</span>
                                                        </td>
                                                        <td>
                                                            <h5 className="fs-14 my-1">$128.50</h5>
                                                            <span className="text-muted fs-12">Price</span>
                                                        </td>
                                                        <td>
                                                            <h5 className="fs-14 my-1">37</h5>
                                                            <span className="text-muted fs-12">Quantity</span>
                                                        </td>
                                                        <td>
                                                            <div className="d-flex align-items-center justify-content-end">
                                                                <div className="me-2">
                                                                    <h5 className="fs-14 my-1">$4,754.50</h5>
                                                                    <span className="text-muted fs-12">Amount</span>
                                                                </div>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td>
                                                            <div className="avatar-lg">
                                                                <img src="assets/images/products/p-4.png" alt="Product-1" className="img-fluid rounded-2" />
                                                                </div>
                                                        </td>
                                                        <td className="ps-0">
                                                            <h5 className="fs-14 my-1"><a href="apps-ecommerce-product-details.html" className="link-reset">Smart Headphone </a></h5>
                                                            <span className="text-muted fs-12">17 March 2024</span>
                                                        </td>
                                                        <td>
                                                            <h5 className="fs-14 my-1">$39.99</h5>
                                                            <span className="text-muted fs-12">Price</span>
                                                        </td>
                                                        <td>
                                                            <h5 className="fs-14 my-1">64</h5>
                                                            <span className="text-muted fs-12">Quantity</span>
                                                        </td>
                                                        <td>
                                                            <div className="d-flex align-items-center justify-content-end">
                                                                <div className="me-2">
                                                                    <h5 className="fs-14 my-1">$2,559.36</h5>
                                                                    <span className="text-muted fs-12">Amount</span>
                                                                </div>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td>
                                                            <div className="avatar-lg">
                                                                <img src="assets/images/products/p-5.png" alt="Product-1" className="img-fluid rounded-2" />
                                                                </div>
                                                        </td>
                                                        <td className="ps-0">
                                                            <h5 className="fs-14 my-1"><a href="apps-ecommerce-product-details.html" className="link-reset">Lightweight Jacket</a></h5>
                                                            <span className="text-muted fs-12">12 March 2024</span>
                                                        </td>
                                                        <td>
                                                            <h5 className="fs-14 my-1">$20.00</h5>
                                                            <span className="text-muted fs-12">Price</span>
                                                        </td>
                                                        <td>
                                                            <h5 className="fs-14 my-1">184</h5>
                                                            <span className="text-muted fs-12">Quantity</span>
                                                        </td>
                                                        <td>
                                                            <div className="d-flex align-items-center justify-content-end">
                                                                <div className="me-2">
                                                                    <h5 className="fs-14 my-1">$3,680.00</h5>
                                                                    <span className="text-muted fs-12">Amount</span>
                                                                </div>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td>
                                                            <div className="avatar-lg">
                                                                <img src="assets/images/products/p-6.png" alt="Product-1" className="img-fluid rounded-2" />
                                                                </div>
                                                        </td>
                                                        <td className="ps-0">
                                                            <h5 className="fs-14 my-1"><a href="apps-ecommerce-product-details.html" className="link-reset">Marco Shoes</a></h5>
                                                            <span className="text-muted fs-12">05 March 2024</span>
                                                        </td>
                                                        <td>
                                                            <h5 className="fs-14 my-1">$28.49</h5>
                                                            <span className="text-muted fs-12">Price</span>
                                                        </td>
                                                        <td>
                                                            <h5 className="fs-14 my-1">69</h5>
                                                            <span className="text-muted fs-12">Quantity</span>
                                                        </td>
                                                        <td>
                                                            <div className="d-flex align-items-center justify-content-end">
                                                                <div className="me-2">
                                                                    <h5 className="fs-14 my-1">$1,965.81</h5>
                                                                    <span className="text-muted fs-12">Amount</span>
                                                                </div>
                                                            </div>
                                                        </td>
                                                    </tr>

                                                </tbody>
                                            </table>
                                        </div>
                                    </div>

                                    <div className="card-footer">
                                        <div className="align-items-center justify-content-between row text-center text-sm-start">
                                            <div className="col-sm">
                                                <div className="text-muted">
                                                    Showing <span className="fw-semibold">5</span> of <span className="fw-semibold">10</span> Results
                                                </div>
                                            </div>
                                            <div className="col-sm-auto mt-3 mt-sm-0">
                                                <ul className="pagination pagination-boxed pagination-sm mb-0 justify-content-center">
                                                    <li className="page-item disabled">
                                                        <a href="layouts-horizontal.html#" className="page-link"><i className="ti ti-chevron-left"></i></a>
                                                    </li>
                                                    <li className="page-item active">
                                                        <a href="layouts-horizontal.html#" className="page-link">1</a>
                                                    </li>
                                                    <li className="page-item">
                                                        <a href="layouts-horizontal.html#" className="page-link">2</a>
                                                    </li>
                                                    <li className="page-item">
                                                        <a href="layouts-horizontal.html#" className="page-link"><i className="ti ti-chevron-right"></i></a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    <div className="col-auto info-sidebar">
                        <div className="alert alert-primary d-flex align-items-center">
                            +(012) 123 456 78
                        </div>

                        <div className="card bg-primary">
                            <div className="card-body" >
                                <h1><i className="ti ti-receipt-tax text-white"></i></h1>
                                <h4 className="text-white">Estimated tax for this year</h4>
                                <p className="text-white text-opacity-75">We kindly encourage you to review your recent transactions</p>
                                <a href="layouts-horizontal.html#!" className="btn btn-sm rounded-pill btn-info">Activate Now</a>
                            </div>
                        </div>

                        <div className="card">
                            <div className="card-body">
                                <div className="d-flex mb-3 justify-content-between align-items-center">
                                    <h4 className="header-title">Recent Orders:</h4>
                                    <div>
                                        <a href="javascript:void(0);" className="btn btn-sm btn-primary rounded-circle btn-icon"><i className="ti ti-plus"></i></a>
                                    </div>
                                </div>
                                <div className="d-flex align-items-center gap-2 position-relative mb-2">
                                    <div className="avatar-md flex-shrink-0">
                                        <img src="assets/images/products/p-6.png" alt="product-pic" height="36" />
                                        </div>
                                    <div>
                                        <h5 className="fs-14 my-1"><a href="apps-ecommerce-order-details.html" className="stretched-link link-reset">Marco Shoes</a></h5>
                                        <span className="text-muted fs-12">$29.99 x 1 = $29.99</span>
                                    </div>
                                    <div className="ms-auto">
                                        <span className="badge badge-soft-success px-2 py-1">Sold</span>
                                    </div>
                                </div>

                                <div className="d-flex align-items-center gap-2 position-relative mb-2">
                                    <div className="avatar-md flex-shrink-0">
                                        <img src="assets/images/products/p-1.png" alt="product-pic" height="36" />
                                        </div>
                                    <div>
                                        <h5 className="fs-14 my-1"><a href="apps-ecommerce-order-details.html" className="stretched-link link-reset">High Waist Tshirt</a></h5>
                                        <span className="text-muted fs-12">$9.99 x 3 = $29.97</span>
                                    </div>
                                    <div className="ms-auto">
                                        <span className="badge badge-soft-success px-2 py-1">Sold</span>
                                    </div>
                                </div>

                                <div className="d-flex align-items-center gap-2 position-relative mb-2">
                                    <div className="avatar-md flex-shrink-0">
                                        <img src="assets/images/products/p-3.png" alt="product-pic" height="36" />
                                        </div>
                                    <div>
                                        <h5 className="fs-14 my-1"><a href="apps-ecommerce-order-details.html" className="stretched-link link-reset">Comfirt Chair</a></h5>
                                        <span className="text-muted fs-12">$49.99 x 1 = $49.99</span>
                                    </div>
                                    <div className="ms-auto">
                                        <span className="badge badge-soft-danger px-2 py-1">Return</span>
                                    </div>
                                </div>

                                <div className="d-flex align-items-center gap-2 position-relative mb-2">
                                    <div className="avatar-md flex-shrink-0">
                                        <img src="assets/images/products/p-4.png" alt="product-pic" height="36" />
                                        </div>
                                    <div>
                                        <h5 className="fs-14 my-1"><a href="apps-ecommerce-order-details.html" className="stretched-link link-reset">Smart Headphone</a></h5>
                                        <span className="text-muted fs-12">$39.99 x 1 = $39.99</span>
                                    </div>
                                    <div className="ms-auto">
                                        <span className="badge badge-soft-success px-2 py-1">Sold</span>
                                    </div>
                                </div>

                                <div className="d-flex align-items-center gap-2 position-relative">
                                    <div className="avatar-md flex-shrink-0">
                                        <img src="assets/images/products/p-2.png" alt="product-pic" height="36" />
                                        </div>
                                    <div>
                                        <h5 className="fs-14 my-1"><a href="apps-ecommerce-order-details.html" className="stretched-link link-reset">Laptop Bag</a></h5>
                                        <span className="text-muted fs-12">$12.99 x 4 = $51.96</span>
                                    </div>
                                    <div className="ms-auto">
                                        <span className="badge badge-soft-success px-2 py-1">Sold</span>
                                    </div>
                                </div>

                                <div className="mt-3 text-center">
                                    <a href="layouts-horizontal.html#!" className="text-decoration-underline fw-semibold ms-auto link-offset-2 link-dark">View All</a>
                                </div>
                            </div>
                            <div className="card-body p-0 border-top border-dashed">
                                <h4 className="header-title px-3 mb-2 mt-3">Recent Activity:</h4>
                                <div className="my-3 px-3" data-simplebar="true" style={{ maxHeight: '370px' }}>
                                    <div className="timeline-alt py-0">
                                        <div className="timeline-item">
                                            <i className="ti ti-basket bg-info-subtle text-info timeline-icon"></i>
                                            <div className="timeline-item-info">
                                                <a href="javascript:void(0);" className="link-reset fw-semibold mb-1 d-block">You sold an item</a>
                                                <span className="mb-1">Paul Burgess just purchased “My - Admin Dashboard”!</span>
                                                <p className="mb-0 pb-3">
                                                    <small className="text-muted">5 minutes ago</small>
                                                </p>
                                            </div>
                                        </div>

                                        <div className="timeline-item">
                                            <i className="ti ti-rocket bg-primary-subtle text-primary timeline-icon"></i>
                                            <div className="timeline-item-info">
                                                <a href="javascript:void(0);" className="link-reset fw-semibold mb-1 d-block">Product on the Theme Market</a>
                                                <span className="mb-1">Reviewer added
                                                    <span className="fw-medium">Admin Dashboard</span>
                                                </span>
                                                <p className="mb-0 pb-3">
                                                    <small className="text-muted">30 minutes ago</small>
                                                </p>
                                            </div>
                                        </div>

                                        <div className="timeline-item">
                                            <i className="ti ti-message bg-info-subtle text-info timeline-icon"></i>
                                            <div className="timeline-item-info">
                                                <a href="javascript:void(0);" className="link-reset fw-semibold mb-1 d-block">Robert Delaney</a>
                                                <span className="mb-1">Send you message
                                                    <span className="fw-medium">"Are you there?"</span>
                                                </span>
                                                <p className="mb-0 pb-3">
                                                    <small className="text-muted">2 hours ago</small>
                                                </p>
                                            </div>
                                        </div>

                                        <div className="timeline-item">
                                            <i className="ti ti-photo bg-primary-subtle text-primary timeline-icon"></i>
                                            <div className="timeline-item-info">
                                                <a href="javascript:void(0);" className="link-reset fw-semibold mb-1 d-block">Audrey Tobey</a>
                                                <span className="mb-1">Uploaded a photo
                                                    <span className="fw-medium">"Error.jpg"</span>
                                                </span>
                                                <p className="mb-0 pb-3">
                                                    <small className="text-muted">14 hours ago</small>
                                                </p>
                                            </div>
                                        </div>

                                        <div className="timeline-item">
                                            <i className="ti ti-basket bg-info-subtle text-info timeline-icon"></i>
                                            <div className="timeline-item-info">
                                                <a href="javascript:void(0);" className="link-reset fw-semibold mb-1 d-block">You sold an item</a>
                                                <span className="mb-1">Paul Burgess just purchased “My - Admin Dashboard”!</span>
                                                <p className="mb-0 pb-3">
                                                    <small className="text-muted">16 hours ago</small>
                                                </p>
                                            </div>
                                        </div>

                                        <div className="timeline-item">
                                            <i className="ti ti-rocket bg-primary-subtle text-primary timeline-icon"></i>
                                            <div className="timeline-item-info">
                                                <a href="javascript:void(0);" className="link-reset fw-semibold mb-1 d-block">Product on the Bootstrap Market</a>
                                                <span className="mb-1">Reviewer added
                                                    <span className="fw-medium">Admin Dashboard</span>
                                                </span>
                                                <p className="mb-0 pb-3">
                                                    <small className="text-muted">22 hours ago</small>
                                                </p>
                                            </div>
                                        </div>

                                        <div className="timeline-item">
                                            <i className="ti ti-message bg-info-subtle text-info timeline-icon"></i>
                                            <div className="timeline-item-info">
                                                <a href="javascript:void(0);" className="link-reset fw-semibold mb-1 d-block">Robert Delaney</a>
                                                <span className="mb-1">Send you message
                                                    <span className="fw-medium">"Are you there?"</span>
                                                </span>
                                                <p className="mb-0 pb-2">
                                                    <small className="text-muted">2 days ago</small>
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
            <footer className="footer">
                <div className="page-container">
                    <div className="row">
                        <div className="col-md-6 text-center text-md-start">
                            <script>document.write(new Date().getFullYear())</script> © Osen - By <span className="fw-bold text-decoration-underline text-uppercase text-reset fs-12">Coderthemes</span>
                        </div>
                        <div className="col-md-6">
                            <div className="text-md-end footer-links d-none d-md-block">
                                <a href="javascript: void(0);">About</a>
                                <a href="javascript: void(0);">Support</a>
                                <a href="javascript: void(0);">Contact Us</a>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>

        </div>


    </div>

)

export default Dashboard;