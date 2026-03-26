import React, { useState } from "react";

const TaskList = ({ tasks, addTask, deleteTask }) => {
  const [input, setInput] = useState("");

  const handleAdd = () => {
    addTask(input);
    setInput(""); // Clear input
  };

  return (
    <div className="task-list">
      <input
        type="text"
        placeholder="Enter a task"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleAdd} style={{ marginLeft: "5px" }}>
        Add
      </button>

      <ul>
        {tasks.map((task, index) => (
          <li key={index} style={{ marginTop: "10px" }}>
            {task}{" "}
            <button onClick={() => deleteTask(index)} style={{ marginLeft: "10px" }}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;