import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center mt-20">
      <h1 className="text-4xl font-bold mb-4">Welcome to College Dashboard</h1>
      <p className="mb-6 text-center max-w-xl">
        Discover colleges, add favorites, and read/write reviews easily.
      </p>
      <button
        className="px-6 py-2 bg-blue-600 text-white rounded"
        onClick={() => navigate("/colleges")}
      >
        Get Started
      </button>
    </div>
  );
}

export default Home;
