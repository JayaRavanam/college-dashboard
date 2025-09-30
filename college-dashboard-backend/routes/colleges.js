const express = require("express");
const College = require("../models/College");
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { location, course, feeMin, feeMax, search, sort } = req.query;
    let filter = {};
    if (location) filter.location = location;
    if (course) filter.course = course;
    if (feeMin || feeMax) {
      filter.fee = {};
      if (feeMin) filter.fee.$gte = Number(feeMin);
      if (feeMax) filter.fee.$lte = Number(feeMax);
    }
    if (search) filter.name = { $regex: search, $options: "i" };

    let query = College.find(filter);
    if (sort === "feeAsc") query = query.sort({ fee: 1 });
    if (sort === "feeDesc") query = query.sort({ fee: -1 });

    const colleges = await query.exec();
    res.json(colleges);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
