import React, { useState, useEffect } from "react";
import { createFamily, getFamilies } from "./services/familyService";

function App() {
  const [familyName, setFamilyName] = useState("");
  const [families, setFamilies] = useState([]);

  const loadFamilies = async () => {
    const data = await getFamilies();
    setFamilies(data);
  };

  useEffect(() => {
    loadFamilies();
  }, []);

  const handleCreateFamily = async () => {
    if (!familyName.trim()) return;

    await createFamily(familyName);
    setFamilyName("");

    loadFamilies();
  };

  return (
    <div>
      <h1>Family Tree App</h1>

      <input
        type="text"
        value={familyName}
        onChange={(e) => setFamilyName(e.target.value)}
        placeholder="Enter family name"
      />

      <button onClick={handleCreateFamily}>
        Create Family
      </button>

      <h2>Your Families</h2>

      {families.map((family) => (
        <div key={family.id}>
          <p>{family.familyName}</p>
          <small>ID: {family.id}</small>
        </div>
      ))}
    </div>
  );
}

export default App;