const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const collegesRoute = require("./routes/colleges");
const reviewsRoute = require("./routes/reviews");
const favoritesRoute = require("./routes/favorites");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/colleges", collegesRoute);
app.use("/reviews", reviewsRoute);
app.use("/favorites", favoritesRoute);

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(process.env.PORT, () =>
      console.log(`Backend running on port ${process.env.PORT}`)
    );
  })
  .catch(err => console.error(err));
