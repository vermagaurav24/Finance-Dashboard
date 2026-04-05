import React from "react";
import { useAppContext } from "../../context/AppContext";

const DarkModeToggle = () => {
  const { darkMode, setDarkMode } = useAppContext();

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="px-3 py-1 rounded border 
      bg-gray-200 text-black 
      dark:bg-white dark:text-black 
      hover:opacity-90 transition"
    >
      {darkMode ? "☀ Light" : "🌙 Dark"}
    </button>
  );
};

export default DarkModeToggle;