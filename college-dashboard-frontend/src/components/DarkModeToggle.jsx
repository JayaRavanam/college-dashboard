import React, { useState, useEffect } from "react";

function DarkModeToggle() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  return (
    <button
      className="px-2 py-1 border rounded"
      onClick={() => setDarkMode(!darkMode)}
    >
      {darkMode ? "Light" : "Dark"}
    </button>
  );
}

export default DarkModeToggle;
