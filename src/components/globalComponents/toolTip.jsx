import { Tooltip, OverlayTrigger } from "react-bootstrap";

export default function ToolTip({ children, message, position = "top" }) {
  return (
    <OverlayTrigger
      placement={position} // Tooltip position (top, bottom, left, right)
      overlay={(props) => <Tooltip {...props}>{message}</Tooltip>} // Tooltip text
    >
      {children}
    </OverlayTrigger>
  );
}
