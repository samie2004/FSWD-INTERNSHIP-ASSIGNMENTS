import React, { useState } from "react";

const FolderArchitect = () => {
  const [folders, setFolders] = useState([
    { name: "Documents" },
    { name: "Pictures" },
    { name: "Music" },
  ]);
  const [message, setMessage] = useState("");

  // Simulate a cut/copy operation with delay
  const handleCopy = (folderName) => {
    setMessage("Retrieving data. Wait a few seconds...");
    setTimeout(() => {
      setMessage(`Folder "${folderName}" copied successfully!`);
    }, 2000); 
  };

  const handleCut = (folderName) => {
    setMessage("Retrieving data. Wait a few seconds...");
    setTimeout(() => {
      setFolders(folders.filter(f => f.name !== folderName));
      setMessage(`Folder "${folderName}" moved successfully!`);
    }, 2000); 
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto", textAlign: "center" }}>
      <h2>Folder Architect</h2>
      {message && <p style={{ color: "blue" }}>{message}</p>}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {folders.map((folder) => (
          <li key={folder.name} style={{ marginBottom: "10px" }}>
             {folder.name}{" "}
            <button onClick={() => handleCopy(folder.name)}>Copy</button>{" "}
            <button onClick={() => handleCut(folder.name)}>Cut</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FolderArchitect;