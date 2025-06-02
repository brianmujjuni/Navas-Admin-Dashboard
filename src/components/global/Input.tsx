import React from "react";
import { Form } from "react-bootstrap";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";

interface InputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  type: string;
}

export default function Input({ value, onChange, placeholder, type }: InputProps) {
  const [showPassword, setShowPassword] = React.useState(false);

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div>
      {/* <Form.Label className="text-muted" style={{ fontSize: '10px' }}>{label}</Form.Label> */}
    
      <div className="d-flex align-items-center border rounded p-2">
        
        <Form.Control
          type={type === "password" ? (showPassword ? "text" : "password") : type}
          placeholder={placeholder}
          className="border-0 bg-transparent flex-grow-1"
          value={value}
          required
         
          onChange={(e) => onChange(e as React.ChangeEvent<HTMLInputElement>)}
        />
        {type === "password" && (
          showPassword ? (
            <FaRegEye
              size={22}
              className="text-primary cursor-pointer"
              onClick={toggleShowPassword}
            />
          ) : (
            <FaRegEyeSlash
              size={22}
              className="text-secondary cursor-pointer"
              onClick={toggleShowPassword}
            />
          )
        )}
      
      </div>
 
    </div>
  );
}
