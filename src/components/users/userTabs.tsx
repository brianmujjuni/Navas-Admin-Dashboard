import { useState } from "react";
import { Offcanvas, Card } from "react-bootstrap";
import AccessForm from "./accessForm";
import AccesRoles from "./accesRoles";
interface UserTabsProps {
  show: boolean;
  handleClose: () => void;
}
const tabList = [
    { id: "home-b2", icon: "ti ti-home", label: "General" },
<<<<<<< HEAD
    {
      id: "access",
      icon: "ti ti-user-circle",
      label: "Access",
    },
    {
      id: "settings-b2",
      icon: "ti ti-settings",
      label: "Advanced",
    },
    {
      id: "logs",
      icon: "ti ti-settings",
      label: "Logs",
    },
    {
      id: "custom-fields",
      icon: "ti ti-settings",
      label: "Custom Fields",
    },
=======
    // {
    //   id: "access",
    //   icon: "ti ti-user-circle",
    //   label: "Access",
    // },
    // {
    //   id: "settings-b2",
    //   icon: "ti ti-settings",
    //   label: "Advanced",
    // },
    // {
    //   id: "logs",
    //   icon: "ti ti-settings",
    //   label: "Logs",
    // },
    // {
    //   id: "custom-fields",
    //   icon: "ti ti-settings",
    //   label: "Custom Fields",
    // },
>>>>>>> repo-b/mvpGeofence
  ];
export default function UserTabs({ show, handleClose }: UserTabsProps) {
  const [activeTab, setActiveTab] = useState("home-b2");
  
  return (
    <Offcanvas
      placement="end"
      backdrop="static"
      show={show}
      onHide={handleClose}
      style={{ width: "60vw" }}
    >
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>User Management</Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body>
        <Card className="text-center">
          <Card.Body>
            <ul className="nav nav-tabs nav-justified nav-bordered nav-bordered-danger mb-3">
              {tabList.map((tab) => (
                <li className="nav-item" key={tab.id}>
                  <button
                    className={`nav-link ${
                      activeTab === tab.id ? "active" : ""
                    }`}
                    onClick={() => setActiveTab(tab.id)}
                    aria-controls={tab.id}
                  >
                    <i className={`${tab.icon} fs-18 me-md-1`}></i>
                    <span className="d-none d-md-inline-block">
                      {tab.label}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="tab-content">
              <div
                className={`tab-pane ${
                  activeTab === "home-b2" ? "show active" : ""
                }`}
                id="home-b2"
              >
                <AccessForm />
              </div>
              <div
                className={`tab-pane ${
                  activeTab === "access" ? "show active" : ""
                }`}
                id="home-b2"
              >
                <AccesRoles />
              </div>
            </div>
          </Card.Body>
        </Card>
      </Offcanvas.Body>
    </Offcanvas>
  );
}
