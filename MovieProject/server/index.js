const express = require("express");
require("dotenv").config();
const userrouter = require("./routes/user.route");
const movieRouter = require("./routes/movie.route");
const connectToDb = require("./db/db");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const app = express();
const port = process.env.PORT || 3000;

// Static folder for uploaded images
app.use("/uploads", express.static("uploads"));

app.use(express.json());
app.use(cookieParser());

// ✅ Allow frontend access
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use("/auth", userrouter);
app.use("/movie", movieRouter);

app.listen(port, async () => {
  try {
    await connectToDb();
    console.log(" Server is running on port " + port);
  } catch (error) {
    console.log(" Error connecting to the database:", error);
  }
});
