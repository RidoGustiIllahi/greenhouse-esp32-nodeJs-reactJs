import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [mode, setMode] = useState("Auto"); // toggle mode

  const toggleMode = () => {
    setMode((prev) => (prev === "Auto" ? "Manual" : "Auto"));
  };

  return (
    <nav className="navbar">

      <div className="navbar-logo">
        <Link to="/dashboard">LOGO</Link>
      </div>

      <ul className="navbar-menu">
        <li><Link to="/sensor-dht">Sensor DHT</Link></li>
        <li><Link to="/sensor-ldr">Sensor LDR</Link></li>
        <li><Link to="/sensor-soil">Sensor Soil</Link></li>
        <li><Link to="/state-led">State Led</Link></li>
        <li><Link to="/state-pompa">State Pompa</Link></li>
        <li><Link to="/state-servo">State Servo</Link></li>
        <li><Link to="/threshold-temperature">Threshold Temperature</Link></li>
        <li><Link to="/threshold-lux">Threshold Lux</Link></li>
        <li><Link to="/threshold-moisture">Threshold Moisture</Link></li>
        <li><Link to="/system-type">System Type</Link></li>
        <li><Link to="/user">User</Link></li>
      </ul>

    </nav>
  );
}

export default Navbar;
