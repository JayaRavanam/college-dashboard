import React, { useEffect, useState } from "react";
import axios from "axios";

function Reviews() {
  const [colleges, setColleges] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [formData, setFormData] = useState({
    collegeId: "",
    userName: "",
    rating: 1,
    comment: ""
  });

  useEffect(() => {
    axios.get("http://localhost:5000/colleges").then(res => setColleges(res.data));
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const res = await axios.get("http://localhost:5000/reviews");
      setReviews(res.data);
    } catch (err) {
      console.error("Error fetching reviews:", err);
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!formData.collegeId || !formData.userName || !formData.comment) return;
    try {
      await axios.post("http://localhost:5000/reviews", formData);
      setFormData({ collegeId: "", userName: "", rating: 1, comment: "" });
      fetchReviews();
    } catch (err) {
      console.error("Error submitting review:", err);
    }
  };

  return (
    <div className="p-4">
      {/* Review Form */}
      <h2 className="text-2xl font-bold mb-4">Add a Review</h2>
      <form className="flex flex-col gap-2 mb-6" onSubmit={handleSubmit}>
        <select
          value={formData.collegeId}
          onChange={e => setFormData({ ...formData, collegeId: e.target.value })}
          className="border p-1 rounded"
        >
          <option value="">Select College</option>
          {colleges.map(c => (
            <option key={c._id} value={c._id}>{c.name}</option>
          ))}
        </select>
        <input
          placeholder="Your Name"
          value={formData.userName}
          onChange={e => setFormData({ ...formData, userName: e.target.value })}
          className="border p-1 rounded"
        />
        <select
          value={formData.rating}
          onChange={e => setFormData({ ...formData, rating: Number(e.target.value) })}
          className="border p-1 rounded"
        >
          {[1,2,3,4,5].map(n => <option key={n} value={n}>{n} Stars</option>)}
        </select>
        <textarea
          placeholder="Comment"
          value={formData.comment}
          onChange={e => setFormData({ ...formData, comment: e.target.value })}
          className="border p-1 rounded"
        />
        <button className="px-4 py-2 bg-blue-600 text-white rounded">Submit</button>
      </form>

      {/* Display Reviews */}
      <h2 className="text-2xl font-bold mb-4">All Reviews</h2>
      <div className="flex flex-col gap-2">
        {reviews.map(r => (
          <div key={r._id} className="border p-2 rounded bg-white dark:bg-gray-800">
            <p><strong>{r.userName}</strong> rated <strong>{r.rating} ⭐</strong></p>
            <p>College: {r.collegeId?.name}</p>
            <p>{r.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Reviews;
