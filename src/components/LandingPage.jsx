import React from "react";
import "./LandingPage.css";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const navigate = useNavigate();

  const handleEnter = () => {
    console.log("CLICKED BB"); 
    navigate("/splash"); 
  };

  return (
    <div className="landing-container">
      <div className="logo-box" onClick={handleEnter}>
        <h1 className="bb-logo">
          <span className="green">B</span>
          <span className="yellow">B</span>
        </h1>
        <p className="brand-name">Bicycle Brejin</p>
      </div>
    </div>
  );
};

export default LandingPage;