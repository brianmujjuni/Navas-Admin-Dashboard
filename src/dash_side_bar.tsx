import React from 'react';
import { Card, Alert, Badge, ListGroup } from 'react-bootstrap';
import { BiSupport, BiBell, BiLockAlt, BiShieldAlt } from 'react-icons/bi';
import { FiAlertTriangle } from 'react-icons/fi';
import './DashboardSidebar.css'; // Custom CSS for sidebar

interface ActivityItem {
  id: number;
  type: 'login' | 'alert' | 'system';
  title: string;
  description: string;
  time: string;
  location: string;
  icon: React.ReactNode;
  variant: 'primary' | 'info' | 'warning';
}

const DashboardSideBar = () => {
  const activities: ActivityItem[] = [
    {
      id: 1,
      type: 'login',
      title: 'Login Detected',
      description: 'Successful authentication',
      time: '5 minutes ago',
      location: '192.0.01.1 - Uganda',
      icon: <BiLockAlt size={18} />,
      variant: 'info'
    },
    {
      id: 2,
      type: 'system',
      title: 'System Check',
      description: 'Routine maintenance performed',
      time: '2 hours ago',
      location: 'Internal System',
      icon: <BiShieldAlt size={18} />,
      variant: 'primary'
    },
    {
      id: 3,
      type: 'alert',
      title: 'Security Alert',
      description: 'Unusual login attempt blocked',
      time: '14 hours ago',
      location: '193.122.45.67 - Unknown',
      icon: <FiAlertTriangle size={18} />,
      variant: 'warning'
    },
    {
      id: 4,
      type: 'login',
      title: 'Login Detected',
      description: 'Successful authentication',
      time: '16 hours ago',
      location: '192.0.01.1 - Uganda',
      icon: <BiLockAlt size={18} />,
      variant: 'info'
    },
    {
      id: 5,
      type: 'system',
      title: 'Backup Completed',
      description: 'Nightly database backup',
      time: '22 hours ago',
      location: 'Internal System',
      icon: <BiShieldAlt size={18} />,
      variant: 'primary'
    }
  ];

  return (
    <div className="dashboard-sidebar">
      {/* Support Alert */}
      {/* <Alert variant="primary" className="support-alert">
        <div className="d-flex align-items-center">
          <BiSupport className="me-2" size={20} />
          <div>
            <strong>Support:</strong> +256-39-370-88-88
            <div className="support-hours">24/7 Emergency Support</div>
          </div>
        </div>
      </Alert> */}

      {/* System Broadcast */}
      {/* <Card className="system-broadcast mb-4">
        <Card.Body>
          <div className="d-flex align-items-start mb-3">
            <FiAlertTriangle className="me-2" size={24} color="white" />
            <div>
              <Badge bg="light" text="dark" className="mb-1">
                System Broadcast
              </Badge>
              <Card.Title className="text-white mb-2">Planned System Upgrade!</Card.Title>
            </div>
          </div>
          <Card.Text className="text-white-75">
            We'll be performing a system upgrade from <strong>12:00 AM - 06:00 AM EAT</strong>.
            Some services may be temporarily unavailable during this period.
          </Card.Text>
          <div className="d-flex justify-content-between align-items-center mt-3">
            <Badge pill bg="warning" text="dark">
              Scheduled Maintenance
            </Badge>
            <small className="text-white-50">Tomorrow</small>
          </div>
        </Card.Body>
      </Card> */}

      {/* Recent Activity */}
      {/* <Card className="activity-card">
        <Card.Body className="p-0">
          <div className="card-header px-3 pt-3 pb-2">
            <Card.Title className="mb-0">
              <BiBell className="me-2" />
              Recent Activity
            </Card.Title>
            <Badge bg="light" text="primary" pill className="ms-2">
              {activities.length} New
            </Badge>
          </div>
          
          <ListGroup variant="flush" className="activity-list">
            {activities.map((activity) => (
              <ListGroup.Item key={activity.id} className="activity-item">
                <div className="d-flex">
                  <div className={`icon-container bg-${activity.variant}-subtle`}>
                    {activity.icon}
                  </div>
                  <div className="ms-3 flex-grow-1">
                    <div className="d-flex justify-content-between">
                      <h6 className="mb-1">{activity.title}</h6>
                      <small className="text-muted">{activity.time}</small>
                    </div>
                    <p className="mb-1 small">{activity.description}</p>
                    <small className="text-muted">
                      <i className="bi bi-geo-alt me-1"></i>
                      {activity.location}
                    </small>
                  </div>
                </div>
              </ListGroup.Item>
            ))}
          </ListGroup>
          
          <div className="text-center py-2 border-top">
            <a href="#view-all" className="text-primary small">
              View All Activity
            </a>
          </div>
        </Card.Body>
      </Card> */}
    </div>
  );
};

export default DashboardSideBar;