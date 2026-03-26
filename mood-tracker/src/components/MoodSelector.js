import React from "react";

const MoodSelector = ({ onMoodChange }) => {
  const moods = ["😊 Happy", "😢 Sad", "😎 Cool", "😡 Angry", "😌 Relaxed"];

  return (
    <div className="mood-selector">
      {moods.map((m) => (
        <button
          key={m}
          onClick={() => onMoodChange(m)}
          style={{ margin: "5px", padding: "10px 20px" }}
        >
          {m}
        </button>
      ))}
    </div>
  );
};

export default MoodSelector;