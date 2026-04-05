import React from "react";
import { useAppContext } from "../../context/AppContext";

const RoleSwitcher = () => {
  const { role, setRole } = useAppContext();

  return (
    <div className="flex items-center gap-3">
      <span className="border px-3 py-1 rounded 
      bg-gray-200 text-black 
      dark:bg-white dark:text-black">Role:</span>

      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="border px-3 py-1 rounded 
        bg-gray-200 text-black 
        dark:bg-white dark:text-black">
  
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  );
};

export default RoleSwitcher;