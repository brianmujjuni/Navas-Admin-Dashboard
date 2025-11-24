// src/components/uis-basics/Preloader.tsx (Pure CSS Version)
import React from "react";
import "./Preloader.css";

interface PreloaderProps {
  size?: "sm" | "md" | "lg";
  text?: string;
  fullscreen?: boolean;
}

const Preloader: React.FC<PreloaderProps> = ({
  size = "md",
  text = "Loading...",
  fullscreen = false,
}) => {
  return (
    <div className={`preloader-container ${fullscreen ? "fullscreen" : ""}`}>
      <div className={`preloader preloader-${size}`}>
        <div className="spinner-ring"></div>
        <div className="pulse pulse-1"></div>
        <div className="pulse pulse-2"></div>

        <div className="icon">
          <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor">
            <path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
            <path d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-10v10a1 1 0 001 1h1a1 1 0 001-1V6a1 1 0 00-1-1h-1z" />
          </svg>
        </div>

        <div className="signal signal-1"></div>
        <div className="signal signal-2"></div>
        <div className="signal signal-3"></div>
      </div>

      <div className="preloader-text">{text}</div>
      <div className="preloader-subtext">Connecting to GPS device...</div>
    </div>
  );
};

export default Preloader;