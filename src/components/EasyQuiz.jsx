import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import questionBank from "../questions"; // ✅ import questionBank
import "./EasyQuiz.css";

const EasyQuiz = () => {
  const { type, topic, levelId } = useParams();
  const navigate = useNavigate();

  const [started, setStarted] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [showAnswers, setShowAnswers] = useState(false);

  // ✅ Load questions for the current topic
const questions = questionBank[type]?.[topic]?.[levelId] || [];

  const handleOptionClick = (qIndex, option) => {
    setSelectedOptions({ ...selectedOptions, [qIndex]: option });
  };

  const handleSubmit = () => {
    let newScore = 0;
    questions.forEach((q, index) => {
      if (selectedOptions[index] === q.answer) newScore++;
    });
    setScore(newScore);
    setShowResult(true);
    localStorage.setItem("unlockNextLevel", (parseInt(levelId) + 1).toString());
  };

  const handleRetake = () => {
    setSelectedOptions({});
    setScore(0);
    setShowResult(false);
    setShowAnswers(false);
    setStarted(false);
  };

  const handleExit = () => {
    const nextLevel = parseInt(levelId) + 1;
    if (nextLevel <= 100) {
      const passkey = Math.floor(1000 + Math.random() * 9000).toString();
      localStorage.setItem(`passkey-${type}-${topic}-${nextLevel}`, passkey);
      alert(`🔑 Save this passkey to unlock Easy ${nextLevel}: ${passkey}`);
    }
    navigate(`/easy/${type}/${topic}`);
  };

  return (
    <div className="easy-quiz-container no-select">
      {!started && !showResult && (
        <div className="ready-box">
          <h2>🚀 Ready for Easy Set {levelId}?</h2>
          <p>Once you start, you cannot exit until submission ⏳</p>
          <button className="start-btn" onClick={() => setStarted(true)}>
            Start Test
          </button>
        </div>
      )}

      {started && !showResult && (
        <div>
          <div className="quiz-header">
            <h2>
              📝 Easy Set {levelId}: {topic.replace(/([A-Z])/g, " $1").trim()}
            </h2>
            <p>⏰ Duration: 15 min</p>
          </div>
          {questions.map((q, index) => (
            <div key={index} className="question-box">
              <p>
                <strong>Q{index + 1}:</strong> {q.question}
              </p>
              <div className="options">
                {q.options.map((opt, i) => (
                  <button
                    key={i}
                    className={`option-btn ${
                      selectedOptions[index] === opt ? "selected" : ""
                    }`}
                    onClick={() => handleOptionClick(index, opt)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <button className="submit-btn" onClick={handleSubmit}>
            ✅ Submit
          </button>
        </div>
      )}

      {showResult && (
        <div className="result-box">
          <h2>🎉 Test Completed!</h2>
          <p>
            You scored <strong>{score}</strong> / {questions.length}
          </p>
          <p className="grade">
            Grade: {((score / questions.length) * 100).toFixed(0)}%
          </p>

          <div className="result-actions">
            {!showAnswers && (
              <>
                <button className="retake-btn" onClick={handleRetake}>
                  🔄 Retake Test
                </button>
                <button
                  className="answers-btn"
                  onClick={() => setShowAnswers(true)}
                >
                  📖 Show Answers
                </button>
              </>
            )}

            {showAnswers && (
              <>
                <button
                  className="start-btn"
                  onClick={() =>
                    navigate(`/easy/${type}/${topic}/${parseInt(levelId) + 1}`)
                  }
                >
                  🔓 Go to Easy {parseInt(levelId) + 1}
                </button>
                <button className="exit-btn" onClick={handleExit}>
                  🚪 Exit (Get Passkey)
                </button>
              </>
            )}
          </div>

          {showAnswers && (
            <div className="answers-section">
              <h3>📌 Correct Answers:</h3>
              {questions.map((q, index) => (
                <p key={index}>
                  {q.question} <br />
                  ✅ <span className="correct">{q.answer}</span>
                </p>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default EasyQuiz;
