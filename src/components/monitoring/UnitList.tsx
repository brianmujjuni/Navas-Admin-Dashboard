// src/components/monitoring/UnitList.tsx
import { useMemo } from "react";
import { Card, Form, InputGroup } from "react-bootstrap";
// import { Preloader } from "../uis-basics/preloader";
import { Unit } from "./types";
import { UnitItem } from "./UnitItem";
import Preloader from "./Preloader";

interface Props {
  units: Unit[];
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedUnit: Unit | null;
  tokenStates: Record<string, boolean>;
  onUnitClick: (unit: Unit) => void;
  onToggleToken: (imei: string, active: boolean) => void;
}

export const UnitList = ({
  units,
  searchTerm,
  setSearchTerm,
  selectedUnit,
  tokenStates,
  onUnitClick,
  onToggleToken,
}: Props) => {
  const filteredUnits = useMemo(() => {
    return units.filter((unit) =>
      unit.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
      unit.value.includes(searchTerm)
    );
  }, [units, searchTerm]);

  if (units.length === 0) {
    return (
      <Card className="h-100">
        <Card.Header className="bg-dark text-white">
          <h5 className="mb-0">Fleet Monitoring</h5>
        </Card.Header>
        <Card.Body className="d-flex align-items-center justify-content-center">
          {/* <Preloader fullscreen text="Initializing Map..." /> */}
          {/* <Preloader /> Default medium size */}
          <Preloader size="lg"  />
        </Card.Body>
      </Card>
    );
  }

  return (
    <Card className="h-100 shadow-sm">
      <Card.Header className="bg-dark text-white d-flex flex-column gap-3">
        <h5 className="mb-0">Fleet Monitoring ({units.length})</h5>
        
        <InputGroup size="sm">
          <InputGroup.Text>
            Search
          </InputGroup.Text>
          <Form.Control
            type="text"
            placeholder="Search vehicle..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </InputGroup>
      </Card.Header>

      <Card.Body className="p-3" style={{ overflowY: "auto", maxHeight: "calc(100vh - 250px)" }}>
        <div className="list-group list-group-flush">
          {filteredUnits.length === 0 ? (
            <div className="text-center text-muted py-5">
              <i className="bi bi-truck fs-1"></i>
              <p className="mt-3">No vehicles found</p>
            </div>
          ) : (
            filteredUnits.map((unit) => (
              <UnitItem
                key={unit.value}
                unit={unit}
                isSelected={selectedUnit?.value === unit.value}
                isTokenActive={tokenStates[unit.value] ?? true}
                onClick={() => onUnitClick(unit)}
                onToggleToken={() => {
                  const newState = !(tokenStates[unit.value] ?? true);
                  onToggleToken(unit.value, newState);
                }}
              />
            ))
          )}
        </div>
      </Card.Body>
    </Card>
  );
};