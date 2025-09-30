import React, { useEffect, useState } from "react";
import axios from "axios";

const USER_ID = "user123";

function Colleges() {
  const [colleges, setColleges] = useState([]);
  const [filters, setFilters] = useState({
    location: "",
    course: "",
    minFee: "",
    maxFee: "",
    search: "",
    sort: ""
  });

  useEffect(() => {
    fetchColleges();
  }, [filters]);

  const fetchColleges = async () => {
    try {
      const params = {};
      if (filters.location) params.location = filters.location;
      if (filters.course) params.course = filters.course;
      if (filters.minFee) params.minFee = filters.minFee;
      if (filters.maxFee) params.maxFee = filters.maxFee;
      if (filters.search) params.search = filters.search;
      if (filters.sort) params.sort = filters.sort;

      const res = await axios.get("http://localhost:5000/colleges", { params });
      setColleges(res.data);
    } catch (err) {
      console.error("Error fetching colleges:", err);
    }
  };

  const addToFavorites = async (collegeId) => {
    try {
      await axios.post("http://localhost:5000/favorites", { userId: USER_ID, collegeId });
      alert("Added to favorites!");
    } catch (err) {
      console.error("Error adding to favorites:", err);
    }
  };

  return (
    <div className="p-4">
      {/* Filters */}
      <h2 className="text-2xl font-bold mb-4">Colleges</h2>
      <div className="flex flex-wrap gap-2 mb-4">
        <select
          className="border p-1"
          onChange={(e) => setFilters({ ...filters, location: e.target.value })}
        >
          <option value="">All Locations</option>
          <option value="Hyderabad">Hyderabad</option>
          <option value="Bangalore">Bangalore</option>
          <option value="Chennai">Chennai</option>
        </select>
        <select
          className="border p-1"
          onChange={(e) => setFilters({ ...filters, course: e.target.value })}
        >
          <option value="">All Courses</option>
          <option value="Computer Science">CSE</option>
          <option value="Electronics">ECE</option>
          <option value="MBA">MBA</option>
          <option value="MBBS">MBBS</option>
        </select>
        <input
          type="number"
          placeholder="Min Fee"
          className="border p-1"
          onChange={(e) => setFilters({ ...filters, minFee: e.target.value })}
        />
        <input
          type="number"
          placeholder="Max Fee"
          className="border p-1"
          onChange={(e) => setFilters({ ...filters, maxFee: e.target.value })}
        />
        <input
          type="text"
          placeholder="Search by name"
          className="border p-1"
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />
        <select
          className="border p-1"
          onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
        >
          <option value="">Sort by Fee</option>
          <option value="low">Low → High</option>
          <option value="high">High → Low</option>
        </select>
      </div>

      {/* Colleges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {colleges.length === 0 ? (
          <p>No colleges found</p>
        ) : (
          colleges.map((c) => (
            <div key={c._id} className="border p-4 rounded shadow bg-white dark:bg-gray-800">
              <h3 className="text-xl font-bold">{c.name}</h3>
              <p>{c.location}</p>
              <p>{c.course}</p>
              <p>Fee: ₹{c.fee}</p>
              <button
                className="mt-2 px-2 py-1 bg-green-600 text-white rounded"
                onClick={() => addToFavorites(c._id)}
              >
                ⭐ Add to Favorites
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Colleges;
