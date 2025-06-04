import React from 'react'

export default function statsCards() {
  return (
    <>
    <div className="row g-4">
        {/* <!-- Sales Card --> */}
        <div className="col-12 col-md-6 col-lg-3">
            <div className="card stat-card border-0 shadow-sm">
                <div className="card-body">
                    <div className="d-flex align-items-center mb-3">
                        <div className="stat-icon bg-primary bg-opacity-10 text-primary">
                            <i className="fas fa-shopping-cart"></i>
                        </div>
                        <span className="badge bg-success trend-badge">
                                <i className="fas fa-arrow-up me-1"></i>12.5%
                            </span>
                    </div>
                    <h6 className="text-muted mb-2">Total Sales</h6>
                    <h4 className="mb-3">$24,589</h4>
                    <div className="progress">
                        <div className="progress-bar bg-primary" style={{ width: '75%' }}></div>
                    </div>
                </div>
            </div>
        </div>

        {/* <!-- Users Card --> */}
        <div className="col-12 col-md-6 col-lg-3">
            <div className="card stat-card border-0 shadow-sm">
                <div className="card-body">
                    <div className="d-flex align-items-center mb-3">
                        <div className="stat-icon bg-success bg-opacity-10 text-success">
                            <i className="fas fa-users"></i>
                        </div>
                        <span className="badge bg-danger trend-badge">
                                <i className="fas fa-arrow-down me-1"></i>5.2%
                            </span>
                    </div>
                    <h6 className="text-muted mb-2">Active Users</h6>
                    <h4 className="mb-3">14,789</h4>
                    <div className="progress">
                        <div className="progress-bar bg-success" style={{ width: '65%' }}></div>
                    </div>
                </div>
            </div>
        </div>

        {/* <!-- Orders Card --> */}
        <div className="col-12 col-md-6 col-lg-3">
            <div className="card stat-card border-0 shadow-sm">
                <div className="card-body">
                    <div className="d-flex align-items-center mb-3">
                        <div className="stat-icon bg-warning bg-opacity-10 text-warning">
                            <i className="fas fa-box"></i>
                        </div>
                        <span className="badge bg-success trend-badge">
                                <i className="fas fa-arrow-up me-1"></i>8.4%
                            </span>
                    </div>
                    <h6 className="text-muted mb-2">New Orders</h6>
                    <h4 className="mb-3">1,589</h4>
                    <div className="progress">
                        <div className="progress-bar bg-warning" style={{ width: '85%' }}></div>
                    </div>
                </div>
            </div>
        </div>

        {/* <!-- Revenue Card --> */}
        <div className="col-12 col-md-6 col-lg-3">
            <div className="card stat-card border-0 shadow-sm">
                <div className="card-body">
                    <div className="d-flex align-items-center mb-3">
                        <div className="stat-icon bg-info bg-opacity-10 text-info">
                            <i className="fas fa-dollar-sign"></i>
                        </div>
                        <span className="badge bg-success trend-badge">
                                <i className="fas fa-arrow-up me-1"></i>15.7%
                            </span>
                    </div>
                    <h6 className="text-muted mb-2">Revenue</h6>
                    <h4 className="mb-3">$45,289</h4>
                    <div className="progress">
                        <div className="progress-bar bg-info" style={{ width: '90%' }}></div>
                    </div>
                </div>
            </div>
        </div>
    </div></>
  )
}
