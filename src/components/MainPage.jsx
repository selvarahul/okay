// MainPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./MainPage.css";

const MainPage = () => {
  const navigate = useNavigate();

  return (
    <div className="main-container">
      {/* Profile Button on Top-Right */}
      <div className="profile-container">
        <button 
          className="profile-button" 
          onClick={() => navigate("/dashboard")}
        >
          👤 Profile
        </button>
      </div>

      <h1 className="main-title">Choose Your Category</h1>
      <div className="main-cards">
        <div className="card" onClick={() => navigate("/verbal")}>
          🗣️ Verbal
        </div>
        <div className="card" onClick={() => navigate("/numerical")}>
          🔢 Numerical
        </div>
        <div className="card" onClick={() => navigate("/logical")}>
          🧠 Logical
        </div>
      </div>
    </div>
  );
};

export default MainPage;
