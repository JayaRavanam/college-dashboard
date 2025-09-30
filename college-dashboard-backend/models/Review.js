const mongoose = require("mongoose");

const ReviewSchema = new mongoose.Schema({
  collegeId: { type: mongoose.Schema.Types.ObjectId, ref: "College" },
  userName: String,
  rating: Number,
  comment: String
}, { timestamps: true });

module.exports = mongoose.model("Review", ReviewSchema);
