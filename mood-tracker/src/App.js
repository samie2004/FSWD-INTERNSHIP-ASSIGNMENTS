import React, { useState } from "react";
import MoodSelector from "./components/MoodSelector";
import "./App.css";

function App() {
  const [mood, setMood] = useState(""); // State to track mood

  const handleMoodChange = (selectedMood) => {
    setMood(selectedMood); // Update mood
  };

  return (
    <div className="App">
      <h1>Mood Tracker</h1>
      <MoodSelector onMoodChange={handleMoodChange} />
      {mood && (
        <div className="mood-display">
          <h2>Your mood today: {mood}</h2>
        </div>
      )}
    </div>
  );
}

export default App;