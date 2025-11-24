// src/components/monitoring/UnitItem.tsx
import { Form } from "react-bootstrap";
import { Unit } from "./types";

interface Props {
  unit: Unit;
  isSelected: boolean;
  onClick: () => void;
  isTokenActive: boolean;
  onToggleToken: () => void;
}

export const UnitItem = ({ unit, isSelected, onClick, isTokenActive, onToggleToken }: Props) => {
  const isDisabled = unit.subscription_status !== "running";

  return (
    <div
      className={`list-group-item list-group-item-action d-flex justify-content-between align-items-center ${isSelected ? "active" : ""} ${isDisabled ? "text-muted" : ""}`}
      style={{ opacity: isDisabled ? 0.6 : 1, cursor: isDisabled ? "not-allowed" : "pointer" }}
      onClick={isDisabled ? undefined : onClick}
    >
      <span>{unit.label}</span>
      <Form.Check
        type="switch"
        label={isTokenActive ? "Active" : "Paused"}
        checked={isTokenActive}
        onChange={(e) => {
          e.stopPropagation();
          onToggleToken();
        }}
        disabled={isDisabled}
      />
    </div>
  );
};