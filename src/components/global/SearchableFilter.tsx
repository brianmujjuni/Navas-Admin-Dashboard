import React, { useState, useEffect, useRef } from "react";
import { Form, Dropdown, Badge, Button } from "react-bootstrap";

interface SearchableMultiSelectProps {
  options: { label: string; value: string }[];
  selectedValues: string[];
  onChange: (selected: string[]) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  disabled?: boolean;
}

const SearchableMultiSelect: React.FC<SearchableMultiSelectProps> = ({
  options = [],
  selectedValues = [],
  onChange,
  placeholder = "Select options...",
  searchPlaceholder = "Search...",
  disabled = false,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Filter options based on search term
  // const filteredOptions = searchTerm
  //   ? options.filter(({ label }) =>
  //       label.toLowerCase().includes(searchTerm.trim().toLowerCase())
  //     )
  //   : options;
  const filteredOptions = searchTerm
  ? options.filter(({ label }) =>
      label.toLowerCase().startsWith(searchTerm.trim().toLowerCase())
    )
  : options;

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: any) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSelect = (value: any) => {
    const newSelected = selectedValues.includes(value)
      ? selectedValues.filter((v) => v !== value)
      : [...selectedValues, value];
    onChange(newSelected);
  };

  const removeSelected = (value: any) => {
    const newSelected = selectedValues.filter((v) => v !== value);
    onChange(newSelected);
  };

  const getLabelByValue = (value: any) => {
    const option = options.find((opt) => opt.value === value);
    return option ? option.label : value;
  };

  return (
    <div ref={dropdownRef} className="searchable-multi-select">
      <Dropdown
        show={!disabled && isOpen}
        onToggle={(isOpen) => !disabled && setIsOpen(isOpen)}
      >
        <Dropdown.Toggle
          as={CustomToggle}
          disabled={disabled}
          {...{ selectedValues, placeholder, getLabelByValue, removeSelected }}
        />

        <Dropdown.Menu className="w-100 p-2">
          <div className="px-2 mb-2">
            <Form.Control
              type="text"
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              autoFocus
              disabled={disabled}
            />
          </div>

          <div className="dropdown-options-container">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <Dropdown.Item
                  key={option.value}
                  active={selectedValues.includes(option.value)}
                  onClick={() => {
                    if (!disabled) handleSelect(option.value);
                  }}
                  disabled={disabled}
                >
                  {option.label}
                </Dropdown.Item>
              ))
            ) : (
              <Dropdown.Item disabled>No options found</Dropdown.Item>
            )}
          </div>
        </Dropdown.Menu>
      </Dropdown>
    </div>
  );
};

// Custom toggle component to show selected items as badges
const CustomToggle = React.forwardRef<
  HTMLDivElement,
  {
    children?: React.ReactNode;
    onClick: (e: React.MouseEvent<HTMLDivElement>) => void;
    selectedValues: string[];
    placeholder: string;
    getLabelByValue: (value: string) => string;
    removeSelected: (value: string) => void;
    disabled?: boolean;
  }
>(
  (
    {
      children,
      onClick,
      selectedValues,
      placeholder,
      getLabelByValue,
      removeSelected,
    },
    ref
  ) => (
    <div
      ref={ref as React.ForwardedRef<HTMLDivElement>}
      onClick={(e) => {
        e.preventDefault();
        onClick(e);
      }}
      className="form-control d-flex align-items-center flex-wrap"
      style={{ minHeight: "38px", cursor: "pointer" }}
    >
      {selectedValues.length > 0 ? (
        selectedValues.map((value) => (
          <Badge
            key={value}
            pill
            bg="primary"
            className="me-1 mb-1 d-flex align-items-center"
          >
            {getLabelByValue(value)}
            <Button
              variant="link"
              className="text-white p-0 ms-1"
              style={{ fontSize: "0.7rem", lineHeight: "1" }}
              onClick={(e) => {
                e.stopPropagation();
                removeSelected(value);
              }}
            >
              ×
            </Button>
          </Badge>
        ))
      ) : (
        <span className="text-muted">{placeholder}</span>
      )}
    </div>
  )
);

export default SearchableMultiSelect;
