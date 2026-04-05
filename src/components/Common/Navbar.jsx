import React from "react";
import DarkModeToggle from "./DarkModeToggle";
import RoleSwitcher from "./RoleSwitcher";

const Navbar = () => {
  return (
    <div className="sticky top-0 z-50 bg-white dark:bg-gray-900 shadow-md">
      
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        
        {/* Title */}
        <h1
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="text-xl font-bold text-gray-800 dark:text-white cursor-pointer"
        >
        Finance Dashboard
        </h1>

        {/* Controls */}
        <div className="flex gap-3">
          <DarkModeToggle />
          <RoleSwitcher />
        </div>

      </div>
    </div>
  );
};

export default Navbar;