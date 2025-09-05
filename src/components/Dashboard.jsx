import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const Dashboard = () => {
  const [userData, setUserData] = useState(null);
  const navigate = useNavigate();

  // Dummy progress (later you can replace this with real scores from backend)
  const [progress, setProgress] = useState({
    numerical: {
      "Time and Work": 120,
      "Percentage": 50,
      "SI & CI": 0,
      "Ratio & Proportion": 210,
      "Speed & Distance": 300,
      "Profit & Loss": 80,
      "Averages & Ages": 0,
      "Clocks": 150,
    },
    verbal: {
      "Reading Comprehension": 50,
      "Synonyms": 0,
      "Antonyms": 0,
      "Correct the Statement": 100,
      "Articles": 180,
      "Data Interpretation": 60,
      "Syllogism": 0,
      "Preposition": 220,
    },
    logical: {
      "Seating Arrangement": 300,
      "Blood Relations": 0,
      "Letter Coding": 80,
      "Find Shortest Distance": 120,
      "Analogy": 200,
      "Turns and Facing": 0,
      "Venn Diagram": 150,
      "Puzzle/Analogy": 0,
    },
  });

  useEffect(() => {
    const email = localStorage.getItem("loggedInUserEmail");
    if (!email) {
      navigate("/login");
      return;
    }

    fetch(`http://localhost:8080/api/auth/profile/${email}`)
      .then((res) => {
        if (!res.ok) throw new Error("User not found");
        return res.json();
      })
      .then((data) => {
        setUserData(data);
      })
      .catch((err) => {
        console.error("Profile fetch error:", err);
        alert("User not found!");
        localStorage.removeItem("loggedInUserEmail");
        navigate("/login");
      });
  }, [navigate]);

  // Function to return emoji based on score
  const getEmoji = (score) => {
    if (score === 0) return "😴";
    if (score > 0 && score <= 100) return "🙂";
    if (score > 100 && score <= 200) return "😃";
    if (score > 200 && score <= 300) return "🔥";
    if (score > 300) return "👑";
    return "📘";
  };

  if (!userData) return <p className="loading">Loading Dashboard...</p>;

  return (
    <div className="dashboard-container">
      {/* User Header */}
      <div className="dashboard-header">
        <h1>
          👋 Welcome back, <span>{userData.username}</span>
        </h1>
        <p className="dashboard-email">📧 {userData.email}</p>
      </div>

      {/* Numerical Section */}
      <div className="topics-section">
        <h2>🔢 Numerical Skills</h2>
        <div className="topic-cards">
          {Object.entries(progress.numerical).map(([topic, score]) => (
            <div className="topic-card" key={topic}>
              <h3>{topic}</h3>
              <p>
                Score: {score} {getEmoji(score)}
              </p>
              <div className="progress-bar">
                <div
                  className="progress"
                  style={{ width: `${Math.min(score / 3, 100)}%` }}
                ></div>
              </div>
              <button className="view-btn">View</button>
            </div>
          ))}
        </div>
      </div>

      {/* Verbal Section */}
      <div className="topics-section">
        <h2>🗣️ Verbal Skills</h2>
        <div className="topic-cards">
          {Object.entries(progress.verbal).map(([topic, score]) => (
            <div className="topic-card" key={topic}>
              <h3>{topic}</h3>
              <p>
                Score: {score} {getEmoji(score)}
              </p>
              <div className="progress-bar">
                <div
                  className="progress"
                  style={{ width: `${Math.min(score / 3, 100)}%` }}
                ></div>
              </div>
              <button className="view-btn">View</button>
            </div>
          ))}
        </div>
      </div>

      {/* Logical Section */}
      <div className="topics-section">
        <h2>🧠 Logical Reasoning</h2>
        <div className="topic-cards">
          {Object.entries(progress.logical).map(([topic, score]) => (
            <div className="topic-card" key={topic}>
              <h3>{topic}</h3>
              <p>
                Score: {score} {getEmoji(score)}
              </p>
              <div className="progress-bar">
                <div
                  className="progress"
                  style={{ width: `${Math.min(score / 3, 100)}%` }}
                ></div>
              </div>
              <button className="view-btn">View</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
