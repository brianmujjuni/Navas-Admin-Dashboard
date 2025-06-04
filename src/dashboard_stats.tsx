import React from "react";
import { Card, Row, Col, Container, Badge } from "react-bootstrap";
import DashboardSideBar from "./dash_side_bar";
import "./DashboardStats.css"; // Custom CSS for 3D effects

// Type definitions
interface StatCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  trend?: "up" | "down" | "neutral";
  status?: "online" | "offline" | "warning";
  sinceDate?: string;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  trend = "neutral",
  status,
  sinceDate,
}) => {
  const trendColor = {
    up: "success",
    down: "danger",
    neutral: "secondary",
  };

  const statusColor = {
    online: "success",
    offline: "danger",
    warning: "warning",
  };

  return (
    <Card className="stat-card h-70">
      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start">
          <Card.Title className="text-uppercase mb-3" title={title}>
            {title}
          </Card.Title>
          {status && (
            <Badge pill bg={statusColor[status]} className="status-badge">
              {status}
            </Badge>
          )}
        </div>

        <div className="d-flex align-items-center justify-content-between flex-grow-1">
          <div className="icon-container">
            <div className="icon-wrapper">{icon}</div>
          </div>
          <div className="value-container text-end">
            <h2 className="mb-0 fw-bold">{value}</h2>
            {trend !== "neutral" && (
              <small className={`text-${trendColor[trend]}`}>
                <i className={`bi bi-arrow-${trend}-circle`} />{" "}
                {trend === "up" ? "+" : "-"}5%
              </small>
            )}
          </div>
        </div>

        {sinceDate && (
          <Card.Footer className="bg-transparent border-0 mt-auto">
            <small className="text-muted">
              <i className="bi bi-clock-history me-1" />
              Since {sinceDate}
            </small>
          </Card.Footer>
        )}
      </Card.Body>
    </Card>
  );
};

const MultiStatCard: React.FC<{ stats: StatCardProps[] }> = ({ stats }) => (
  <Card className="multi-stat-card h-100 w-100">
    <Card.Body>
      <Row>
        {stats.map((stat, index) => (
          <Col key={index} md={4} className="mb-3 mb-md-0">
            {/* <StatCard {...stat} /> */}
          </Col>
        ))}
      </Row>
    </Card.Body>
  </Card>
);

const DashboardStats: React.FC = () => {
  const SINCE_DATE = "18-January-2025";

  const mainStats: StatCardProps[] = [
    {
      title: "Total Units",
      value: 687,
      icon: <i className="bi bi-device-ssd fs-1" />,
      trend: "up",
    },
    {
      title: "Units Online",
      value: 90,
      icon: <i className="bi bi-plug fs-1" />,
      status: "online",
      trend: "up",
    },
    {
      title: "Units Offline",
      value: 80,
      icon: <i className="bi bi-plug-fill fs-1" />,
      status: "offline",
      trend: "down",
    },
  ];

  const vehicleStats: StatCardProps[] = [
    {
      title: "Moving",
      value: 87,
      icon: <i className="bi bi-truck fs-1" />,
      status: "online",
    },
    {
      title: "Parked",
      value: 87,
      icon: <i className="bi bi-p-circle fs-1" />,
      status: "warning",
    },
    {
      title: "Idling",
      value: 87,
      icon: <i className="bi bi-speedometer fs-1" />,
      status: "warning",
    },
  ];

  return (
    <Container fluid className="dashboard-container">
      <Row className="g-4">
        <Col xl={9} lg={8} md={12}>
          <Row className="g-4">
            {mainStats.map((stat, index) => (
              <Col key={index} xxl={4} md={6} xs={12}>
                <StatCard {...stat} sinceDate={SINCE_DATE} />
              </Col>
            ))}

            <Col xxl={4} md={6} xs={12}>
              {/* <MultiStatCard stats={vehicleStats} /> */}
            </Col>

            {/* 3D Telematics Map Placeholder */}
            {/* <Col xs={12}>
              <Card className="telematics-map h-100">
                <Card.Body className="p-0 position-relative">
                  <div className="map-container">
                    <div className="map-overlay">
                      <h5 className="text-white">Live Vehicle Tracking</h5>
                      <div className="d-flex justify-content-between">
                        <Badge bg="success" className="me-2">
                          <i className="bi bi-circle-fill me-1" /> Active: 90
                        </Badge>
                        <Badge bg="danger" className="me-2">
                          <i className="bi bi-circle-fill me-1" /> Inactive: 80
                        </Badge>
                        <Badge bg="warning" className="me-2">
                          <i className="bi bi-circle-fill me-1" /> Idling: 87
                        </Badge>
                      </div>
                    </div>
                    <div className="map-3d-effect">
                     
                      <div
                        className="vehicle-marker"
                        style={{ top: "30%", left: "40%" }}
                      >
                        <i className="bi bi-truck text-success" />
                      </div>
                      <div
                        className="vehicle-marker"
                        style={{ top: "60%", left: "70%" }}
                      >
                        <i className="bi bi-truck text-danger" />
                      </div>
                      <div
                        className="vehicle-marker"
                        style={{ top: "50%", left: "20%" }}
                      >
                        <i className="bi bi-truck text-warning" />
                      </div>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col> */}
          </Row>
        </Col>

        <Col xl={3} lg={4} md={12} className="dashboard-sidebar">
          <DashboardSideBar />
        </Col>
      </Row>
    </Container>
  );
};

export default DashboardStats;
