import { useState } from "react";
import { Offcanvas, Card } from "react-bootstrap";
import General from "./general";
interface UserTabsProps {
  show: boolean;
  handleClose: () => void;
}

export default function UserTabs({ show, handleClose }: UserTabsProps) {
  const [activeTab, setActiveTab] = useState("home-b2");
  return (
    <Offcanvas
      placement="bottom"
      backdrop="static"
      show={show}
      onHide={handleClose}
    >
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>Offcanvas</Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body>
        <Card className="text-center">
          <Card.Body>
            <ul className="nav nav-tabs nav-justified nav-bordered nav-bordered-danger mb-3">
              {[
                { id: "home-b2", icon: "ti ti-home", label: "General" },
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
              ].map((tab) => (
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
          </Card.Body>
        </Card>
      </Offcanvas.Body>
    </Offcanvas>
  );
}
