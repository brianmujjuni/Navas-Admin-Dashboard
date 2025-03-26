import React, { useState } from "react";
import { Form, InputGroup } from "react-bootstrap";
import { FiSearch } from "react-icons/fi"; // Using Feather Icons (Fi)
// Alternatively, you could use:
// import { FaSearch } from 'react-icons/fa'; // Font Awesome
// import { BiSearch } from 'react-icons/bi'; // BoxIcons

const FilterInput: React.FC<{
  onFilterChange?: (value: string) => void;
  placeholder?: string;
}> = ({ onFilterChange, placeholder = "Search..." }) => {
  const [filterValue, setFilterValue] = useState("");

  const handleChange = (e: any) => {
    const value = e.target.value;
    setFilterValue(value);
    if (onFilterChange) {
      onFilterChange(value);
    }
  };

  return (
    <InputGroup className="">
      <InputGroup.Text>
        <FiSearch />
      </InputGroup.Text>
      <Form.Control
        type="text"
        placeholder={placeholder}
        value={filterValue}
        onChange={handleChange}
        aria-label="Filter input"
      />
    </InputGroup>
  );
};

export default FilterInput;
