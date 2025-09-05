import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import "./EasyLevels.css";

const EasyLevels = () => {
  const { type, topic } = useParams();
  const navigate = useNavigate();
  const totalLevels = 100;

  // Completed levels
  const [completed, setCompleted] = useState(
    JSON.parse(localStorage.getItem(`${type}-${topic}-completed`)) || []
  );

  // Unlocked levels
  const [unlocked, setUnlocked] = useState(
    JSON.parse(localStorage.getItem(`${type}-${topic}-unlocked`)) || [1] // Easy 1 always unlocked
  );

  // Handle unlock after quiz/test submit
  useEffect(() => {
    const unlockedLevel = localStorage.getItem("unlockNextLevel");
    if (unlockedLevel) {
      const levelToUnlock = parseInt(unlockedLevel);

      // Mark current as completed
      if (!completed.includes(levelToUnlock)) {
        setCompleted((prev) => [...prev, levelToUnlock]);
      }

      // Generate passkey for next level
      generatePasskey(levelToUnlock + 1);

      localStorage.removeItem("unlockNextLevel");
    }
  }, [completed]);

  // Generate and save passkey for next level
  const generatePasskey = (nextLevel) => {
    if (nextLevel <= totalLevels) {
      const passkey = Math.floor(1000 + Math.random() * 9000); // random 4-digit
      localStorage.setItem(`passkey-${type}-${topic}-${nextLevel}`, passkey);
      alert(`✅ Your Passkey to unlock Easy ${nextLevel} is: ${passkey}`);
    }
  };

  // Unlock level by entering passkey
  const handleUnlock = (levelId) => {
    const storedPasskey = localStorage.getItem(
      `passkey-${type}-${topic}-${levelId}`
    );
    if (!storedPasskey) {
      alert("🔒 Complete the previous level first!");
      return;
    }

    const entered = prompt(`🔑 Enter 4-digit passkey to unlock Easy ${levelId}`);
    if (entered === storedPasskey) {
      setUnlocked((prev) => [...prev, levelId]);
      localStorage.setItem(
        `${type}-${topic}-unlocked`,
        JSON.stringify([...unlocked, levelId])
      );
      alert(`🎉 Easy ${levelId} Unlocked!`);
    } else {
      alert("❌ Wrong Passkey!");
    }
  };

  // Persist data
  useEffect(() => {
    localStorage.setItem(
      `${type}-${topic}-completed`,
      JSON.stringify(completed)
    );
    localStorage.setItem(`${type}-${topic}-unlocked`, JSON.stringify(unlocked));
  }, [completed, unlocked, type, topic]);

  // Handle clicking on level
  const handleClick = (levelId) => {
    if (unlocked.includes(levelId)) {
      navigate(`/easy/${type}/${topic}/${levelId}`);
    } else {
      handleUnlock(levelId); // ask for passkey
    }
  };

  return (
    <div className="levels-container">
      <h2>🟢 Easy Levels for {topic.replace("-", " ").toUpperCase()}</h2>
      <div className="levels-grid">
        {Array.from({ length: totalLevels }, (_, i) => i + 1).map((levelId) => {
          const isUnlocked = unlocked.includes(levelId);
          return (
            <button
              key={levelId}
              className={`level-btn ${isUnlocked ? "" : "locked"}`}
              onClick={() => handleClick(levelId)}
            >
              {isUnlocked ? `📝 Easy ${levelId}` : `🔒 Easy ${levelId}`}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default EasyLevels;
