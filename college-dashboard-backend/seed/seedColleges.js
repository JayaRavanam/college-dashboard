const mongoose = require("mongoose");
const College = require("../models/College");
require("dotenv").config();

const seedData = [
  { name: "ABC Engineering College", location: "Hyderabad", course: "Computer Science", fee: 120000 },
  { name: "XYZ Institute of Technology", location: "Bangalore", course: "Electronics", fee: 100000 },
  { name: "Sunrise Business School", location: "Chennai", course: "MBA", fee: 150000 },
  { name: "Greenfield Medical College", location: "Hyderabad", course: "MBBS", fee: 250000 }
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    await College.deleteMany();
    await College.insertMany(seedData);
    console.log("Seed data inserted");
    process.exit();
  })
  .catch(err => console.error(err));
