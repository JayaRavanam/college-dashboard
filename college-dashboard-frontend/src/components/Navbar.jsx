import React from "react";
import { Link } from "react-router-dom";
import DarkModeToggle from "./DarkModeToggle";

function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 bg-white dark:bg-gray-800 shadow">
      <div className="text-2xl font-bold">CollegeDash</div>
      <div className="flex items-center space-x-4">
        <Link to="/">Home</Link>
        <Link to="/colleges">Colleges</Link>
        <Link to="/reviews">Reviews</Link>
        <Link to="/favorites">Favorites</Link>
        <Link to="/logout">Logout</Link>
        <DarkModeToggle />
      </div>
    </nav>
  );
}

export default Navbar;
