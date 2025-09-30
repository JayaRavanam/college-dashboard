const express = require("express");
const Favorite = require("../models/Favorite");
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const favorite = await Favorite.create(req.body);
    res.json(favorite);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:userId", async (req, res) => {
  try {
    const favorites = await Favorite.find({ userId: req.params.userId }).populate("collegeId");
    res.json(favorites);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await Favorite.findByIdAndDelete(req.params.id);
    res.json({ message: "Favorite removed" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
