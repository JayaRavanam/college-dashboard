import React, { useEffect, useState } from "react";
import axios from "axios";

const USER_ID = "user123"; 

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/favorites/${USER_ID}`);
      const cleanData = res.data.filter(f => f.collegeId);
      setFavorites(cleanData);
    } catch (err) {
      console.error("Error fetching favorites:", err);
    }
  };

  const removeFavorite = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/favorites/${id}`);
      fetchFavorites();
    } catch (err) {
      console.error("Error removing favorite:", err);
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">My Favorites</h2>

      {favorites.length === 0 ? (
        <p>No favorites added yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {favorites.map(f => 
            f.collegeId ? (
              <div
                key={f._id}
                className="border p-4 rounded shadow bg-white dark:bg-gray-800"
              >
                <h3 className="text-xl font-bold">{f.collegeId.name}</h3>
                <p>{f.collegeId.location}</p>
                <p>{f.collegeId.course}</p>
                <p>Fee: ₹{f.collegeId.fee}</p>
                <button
                  className="mt-2 px-2 py-1 bg-red-500 text-white rounded"
                  onClick={() => removeFavorite(f._id)}
                >
                  Remove
                </button>
              </div>
            ) : null
          )}
        </div>
      )}
    </div>
  );
}

export default Favorites;
