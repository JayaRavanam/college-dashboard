const mongoose = require("mongoose");

const FavoriteSchema = new mongoose.Schema({
  userId: String,
  collegeId: { type: mongoose.Schema.Types.ObjectId, ref: "College" }
});

module.exports = mongoose.model("Favorite", FavoriteSchema);
